# Basic Flipper Zero Application Examples

## Simple Counter App

### C Implementation
```c
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>
#include <furi.h>

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    int counter;
    bool running;
} CounterApp;

static void counter_draw_callback(Canvas* canvas, void* context) {
    CounterApp* app = (CounterApp*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 32, AlignCenter, AlignCenter, "Counter App");
    
    char counter_str[32];
    snprintf(counter_str, sizeof(counter_str), "Count: %d", app->counter);
    canvas_draw_string_aligned(canvas, 64, 48, AlignCenter, AlignCenter, counter_str);
    
    canvas_set_font(canvas, FontSecondary);
    canvas_draw_string_aligned(canvas, 64, 56, AlignCenter, AlignCenter, "OK: +1, Back: -1");
}

static void counter_input_callback(InputEvent* input_event, void* context) {
    CounterApp* app = (CounterApp*)context;
    
    if(input_event->type == InputTypePress) {
        switch(input_event->key) {
            case InputKeyOk:
                app->counter++;
                view_port_update(app->view_port);
                break;
            case InputKeyBack:
                app->counter--;
                view_port_update(app->view_port);
                break;
            default:
                break;
        }
    }
}

int32_t counter_app(void* p) {
    UNUSED(p);
    
    CounterApp* app = malloc(sizeof(CounterApp));
    app->counter = 0;
    app->running = true;
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    
    view_port_draw_callback_set(app->view_port, counter_draw_callback, app);
    view_port_input_callback_set(app->view_port, counter_input_callback, app);
    
    gui_add_view_port(app->gui, app->view_port, GuiLayerFullscreen);
    
    InputEvent event;
    while(app->running) {
        if(furi_message_queue_get(app->event_queue, &event, FuriWaitForever) == FuriStatusOk) {
            if(event.type == InputTypePress && event.key == InputKeyBack) {
                app->running = false;
            }
        }
    }
    
    gui_remove_view_port(app->gui, app->view_port);
    view_port_free(app->view_port);
    furi_message_queue_free(app->event_queue);
    furi_record_close(RECORD_GUI);
    free(app);
    
    return 0;
}
```

### JavaScript Implementation
```javascript
var counter = 0;

function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 32, "Counter App", Align.Center, Align.Center);
    
    var counterStr = "Count: " + counter;
    GUI.drawStringAligned(64, 48, counterStr, Align.Center, Align.Center);
    
    GUI.setFont(Font.Secondary);
    GUI.drawStringAligned(64, 56, "OK: +1, Back: -1", Align.Center, Align.Center);
    GUI.update();
}

Input.onInput = function(key) {
    if (key === InputKey.Ok) {
        counter++;
        updateDisplay();
    } else if (key === InputKey.Back) {
        counter--;
        updateDisplay();
    }
};

updateDisplay();
```

## SubGHz Scanner

### C Implementation
```c
#include <gui/gui.h>
#include <input/input.h>
#include <subghz/subghz.h>
#include <furi.h>

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    SubGhz* subghz;
    uint32_t frequency;
    uint32_t step;
    bool scanning;
    bool running;
} ScannerApp;

static void scanner_draw_callback(Canvas* canvas, void* context) {
    ScannerApp* app = (ScannerApp*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 20, AlignCenter, AlignCenter, "SubGHz Scanner");
    
    char freq_str[32];
    snprintf(freq_str, sizeof(freq_str), "%.3f MHz", (float)app->frequency / 1000000.0f);
    canvas_draw_string_aligned(canvas, 64, 40, AlignCenter, AlignCenter, freq_str);
    
    if(app->scanning) {
        canvas_draw_string_aligned(canvas, 64, 50, AlignCenter, AlignCenter, "Scanning...");
    } else {
        canvas_draw_string_aligned(canvas, 64, 50, AlignCenter, AlignCenter, "Stopped");
    }
    
    canvas_set_font(canvas, FontSecondary);
    canvas_draw_string_aligned(canvas, 64, 60, AlignCenter, AlignCenter, "OK: Start/Stop");
}

static void scanner_input_callback(InputEvent* input_event, void* context) {
    ScannerApp* app = (ScannerApp*)context;
    
    if(input_event->type == InputTypePress) {
        switch(input_event->key) {
            case InputKeyOk:
                if(app->scanning) {
                    subghz_rx_stop(app->subghz);
                    app->scanning = false;
                } else {
                    subghz_set_frequency(app->subghz, app->frequency);
                    subghz_rx_start(app->subghz, "AM650", app->frequency);
                    app->scanning = true;
                }
                view_port_update(app->view_port);
                break;
            case InputKeyUp:
                app->frequency += app->step;
                if(app->frequency > 928000000) app->frequency = 300000000;
                if(app->scanning) {
                    subghz_set_frequency(app->subghz, app->frequency);
                }
                view_port_update(app->view_port);
                break;
            case InputKeyDown:
                app->frequency -= app->step;
                if(app->frequency < 300000000) app->frequency = 928000000;
                if(app->scanning) {
                    subghz_set_frequency(app->subghz, app->frequency);
                }
                view_port_update(app->view_port);
                break;
            case InputKeyBack:
                app->running = false;
                break;
            default:
                break;
        }
    }
}

int32_t scanner_app(void* p) {
    UNUSED(p);
    
    ScannerApp* app = malloc(sizeof(ScannerApp));
    app->frequency = 433920000;  // 433.92 MHz
    app->step = 1000000;         // 1 MHz steps
    app->scanning = false;
    app->running = true;
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    app->subghz = subghz_alloc();
    
    view_port_draw_callback_set(app->view_port, scanner_draw_callback, app);
    view_port_input_callback_set(app->view_port, scanner_input_callback, app);
    
    gui_add_view_port(app->gui, app->view_port, GuiLayerFullscreen);
    
    InputEvent event;
    while(app->running) {
        if(furi_message_queue_get(app->event_queue, &event, FuriWaitForever) == FuriStatusOk) {
            if(event.type == InputTypePress && event.key == InputKeyBack) {
                app->running = false;
            }
        }
    }
    
    if(app->scanning) {
        subghz_rx_stop(app->subghz);
    }
    
    gui_remove_view_port(app->gui, app->view_port);
    view_port_free(app->view_port);
    furi_message_queue_free(app->event_queue);
    subghz_free(app->subghz);
    furi_record_close(RECORD_GUI);
    free(app);
    
    return 0;
}
```

### JavaScript Implementation
```javascript
var frequency = 433920000;  // 433.92 MHz
var step = 1000000;         // 1 MHz steps
var scanning = false;

function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 20, "SubGHz Scanner", Align.Center, Align.Center);
    
    var freqStr = (frequency / 1000000).toFixed(3) + " MHz";
    GUI.drawStringAligned(64, 40, freqStr, Align.Center, Align.Center);
    
    if(scanning) {
        GUI.drawStringAligned(64, 50, "Scanning...", Align.Center, Align.Center);
    } else {
        GUI.drawStringAligned(64, 50, "Stopped", Align.Center, Align.Center);
    }
    
    GUI.setFont(Font.Secondary);
    GUI.drawStringAligned(64, 60, "OK: Start/Stop", Align.Center, Align.Center);
    GUI.update();
}

function startScanning() {
    SubGHz.setFrequency(frequency);
    SubGHz.rxRaw();
    scanning = true;
    updateDisplay();
}

function stopScanning() {
    SubGHz.stop();
    scanning = false;
    updateDisplay();
}

Input.onInput = function(key) {
    if (key === InputKey.Ok) {
        if(scanning) {
            stopScanning();
        } else {
            startScanning();
        }
    } else if (key === InputKey.Up) {
        frequency += step;
        if(frequency > 928000000) frequency = 300000000;
        if(scanning) {
            SubGHz.setFrequency(frequency);
        }
        updateDisplay();
    } else if (key === InputKey.Down) {
        frequency -= step;
        if(frequency < 300000000) frequency = 928000000;
        if(scanning) {
            SubGHz.setFrequency(frequency);
        }
        updateDisplay();
    }
};

updateDisplay();
```

## NFC Reader

### C Implementation
```c
#include <gui/gui.h>
#include <input/input.h>
#include <nfc/nfc.h>
#include <furi.h>

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    Nfc* nfc;
    NfcData nfc_data;
    bool card_detected;
    bool running;
} NfcApp;

static void nfc_draw_callback(Canvas* canvas, void* context) {
    NfcApp* app = (NfcApp*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 20, AlignCenter, AlignCenter, "NFC Reader");
    
    if(app->card_detected) {
        canvas_draw_string_aligned(canvas, 64, 40, AlignCenter, AlignCenter, "Card Detected!");
        
        char uid_str[32];
        snprintf(uid_str, sizeof(uid_str), "UID: %02X%02X%02X%02X", 
                app->nfc_data.uid[0], app->nfc_data.uid[1], 
                app->nfc_data.uid[2], app->nfc_data.uid[3]);
        canvas_draw_string_aligned(canvas, 64, 50, AlignCenter, AlignCenter, uid_str);
    } else {
        canvas_draw_string_aligned(canvas, 64, 40, AlignCenter, AlignCenter, "Place NFC card...");
    }
    
    canvas_set_font(canvas, FontSecondary);
    canvas_draw_string_aligned(canvas, 64, 60, AlignCenter, AlignCenter, "OK: Read, Back: Exit");
}

static void nfc_input_callback(InputEvent* input_event, void* context) {
    NfcApp* app = (NfcApp*)context;
    
    if(input_event->type == InputTypePress) {
        switch(input_event->key) {
            case InputKeyOk:
                if(nfc_detect(app->nfc)) {
                    if(nfc_read(app->nfc, &app->nfc_data)) {
                        app->card_detected = true;
                    } else {
                        app->card_detected = false;
                    }
                } else {
                    app->card_detected = false;
                }
                view_port_update(app->view_port);
                break;
            case InputKeyBack:
                app->running = false;
                break;
            default:
                break;
        }
    }
}

int32_t nfc_app(void* p) {
    UNUSED(p);
    
    NfcApp* app = malloc(sizeof(NfcApp));
    app->card_detected = false;
    app->running = true;
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    app->nfc = nfc_alloc();
    
    view_port_draw_callback_set(app->view_port, nfc_draw_callback, app);
    view_port_input_callback_set(app->view_port, nfc_input_callback, app);
    
    gui_add_view_port(app->gui, app->view_port, GuiLayerFullscreen);
    
    InputEvent event;
    while(app->running) {
        if(furi_message_queue_get(app->event_queue, &event, FuriWaitForever) == FuriStatusOk) {
            if(event.type == InputTypePress && event.key == InputKeyBack) {
                app->running = false;
            }
        }
    }
    
    gui_remove_view_port(app->gui, app->view_port);
    view_port_free(app->view_port);
    furi_message_queue_free(app->event_queue);
    nfc_free(app->nfc);
    furi_record_close(RECORD_GUI);
    free(app);
    
    return 0;
}
```

### JavaScript Implementation
```javascript
var cardDetected = false;
var nfcData = null;

function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 20, "NFC Reader", Align.Center, Align.Center);
    
    if(cardDetected && nfcData) {
        GUI.drawStringAligned(64, 40, "Card Detected!", Align.Center, Align.Center);
        
        var uidStr = "UID: " + nfcData.uid;
        GUI.drawStringAligned(64, 50, uidStr, Align.Center, Align.Center);
    } else {
        GUI.drawStringAligned(64, 40, "Place NFC card...", Align.Center, Align.Center);
    }
    
    GUI.setFont(Font.Secondary);
    GUI.drawStringAligned(64, 60, "OK: Read, Back: Exit", Align.Center, Align.Center);
    GUI.update();
}

function readNFC() {
    if(NFC.detect()) {
        nfcData = NFC.read();
        if(nfcData) {
            cardDetected = true;
        } else {
            cardDetected = false;
        }
    } else {
        cardDetected = false;
    }
    updateDisplay();
}

Input.onInput = function(key) {
    if (key === InputKey.Ok) {
        readNFC();
    }
};

updateDisplay();
```

## File Manager

### C Implementation
```c
#include <gui/gui.h>
#include <input/input.h>
#include <storage/storage.h>
#include <furi.h>

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    Storage* storage;
    File* file;
    FuriString* current_path;
    FuriString* file_list;
    int selected_index;
    int scroll_offset;
    bool running;
} FileManagerApp;

static void file_manager_draw_callback(Canvas* canvas, void* context) {
    FileManagerApp* app = (FileManagerApp*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 8, AlignCenter, AlignCenter, "File Manager");
    
    canvas_set_font(canvas, FontSecondary);
    canvas_draw_string(canvas, 0, 20, furi_string_get_cstr(app->current_path));
    
    // Draw file list
    int y = 30;
    int max_lines = 5;
    for(int i = 0; i < max_lines && (i + app->scroll_offset) < furi_string_size(app->file_list); i++) {
        if(i == app->selected_index - app->scroll_offset) {
            canvas_draw_rbox(canvas, 0, y - 2, 128, 10, 1);
            canvas_set_color(canvas, ColorWhite);
        }
        
        // Extract line from file_list
        char line[32];
        snprintf(line, sizeof(line), "File %d", i + app->scroll_offset);
        canvas_draw_string(canvas, 2, y, line);
        
        if(i == app->selected_index - app->scroll_offset) {
            canvas_set_color(canvas, ColorBlack);
        }
        
        y += 10;
    }
    
    canvas_set_font(canvas, FontSecondary);
    canvas_draw_string_aligned(canvas, 64, 60, AlignCenter, AlignCenter, "Up/Down: Navigate, OK: Select");
}

static void file_manager_input_callback(InputEvent* input_event, void* context) {
    FileManagerApp* app = (FileManagerApp*)context;
    
    if(input_event->type == InputTypePress) {
        switch(input_event->key) {
            case InputKeyUp:
                if(app->selected_index > 0) {
                    app->selected_index--;
                    if(app->selected_index < app->scroll_offset) {
                        app->scroll_offset = app->selected_index;
                    }
                }
                view_port_update(app->view_port);
                break;
            case InputKeyDown:
                app->selected_index++;
                if(app->selected_index >= app->scroll_offset + 5) {
                    app->scroll_offset = app->selected_index - 4;
                }
                view_port_update(app->view_port);
                break;
            case InputKeyOk:
                // Handle file selection
                view_port_update(app->view_port);
                break;
            case InputKeyBack:
                app->running = false;
                break;
            default:
                break;
        }
    }
}

int32_t file_manager_app(void* p) {
    UNUSED(p);
    
    FileManagerApp* app = malloc(sizeof(FileManagerApp));
    app->selected_index = 0;
    app->scroll_offset = 0;
    app->running = true;
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    app->storage = furi_record_open(RECORD_STORAGE);
    app->current_path = furi_string_alloc();
    app->file_list = furi_string_alloc();
    
    furi_string_set(app->current_path, "/");
    furi_string_set(app->file_list, "File 1\nFile 2\nFile 3\nFile 4\nFile 5\nFile 6\nFile 7\nFile 8");
    
    view_port_draw_callback_set(app->view_port, file_manager_draw_callback, app);
    view_port_input_callback_set(app->view_port, file_manager_input_callback, app);
    
    gui_add_view_port(app->gui, app->view_port, GuiLayerFullscreen);
    
    InputEvent event;
    while(app->running) {
        if(furi_message_queue_get(app->event_queue, &event, FuriWaitForever) == FuriStatusOk) {
            if(event.type == InputTypePress && event.key == InputKeyBack) {
                app->running = false;
            }
        }
    }
    
    gui_remove_view_port(app->gui, app->view_port);
    view_port_free(app->view_port);
    furi_message_queue_free(app->event_queue);
    furi_string_free(app->current_path);
    furi_string_free(app->file_list);
    furi_record_close(RECORD_STORAGE);
    furi_record_close(RECORD_GUI);
    free(app);
    
    return 0;
}
```

### JavaScript Implementation
```javascript
var currentPath = "/";
var fileList = ["File 1", "File 2", "File 3", "File 4", "File 5", "File 6", "File 7", "File 8"];
var selectedIndex = 0;
var scrollOffset = 0;

function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 8, "File Manager", Align.Center, Align.Center);
    
    GUI.setFont(Font.Secondary);
    GUI.drawString(0, 20, currentPath);
    
    // Draw file list
    var y = 30;
    var maxLines = 5;
    for(var i = 0; i < maxLines && (i + scrollOffset) < fileList.length; i++) {
        if(i === selectedIndex - scrollOffset) {
            GUI.drawRbox(0, y - 2, 128, 10, 1);
            GUI.setColor(Color.White);
        }
        
        GUI.drawString(2, y, fileList[i + scrollOffset]);
        
        if(i === selectedIndex - scrollOffset) {
            GUI.setColor(Color.Black);
        }
        
        y += 10;
    }
    
    GUI.setFont(Font.Secondary);
    GUI.drawStringAligned(64, 60, "Up/Down: Navigate, OK: Select", Align.Center, Align.Center);
    GUI.update();
}

Input.onInput = function(key) {
    if (key === InputKey.Up) {
        if(selectedIndex > 0) {
            selectedIndex--;
            if(selectedIndex < scrollOffset) {
                scrollOffset = selectedIndex;
            }
        }
        updateDisplay();
    } else if (key === InputKey.Down) {
        selectedIndex++;
        if(selectedIndex >= scrollOffset + 5) {
            scrollOffset = selectedIndex - 4;
        }
        updateDisplay();
    } else if (key === InputKey.Ok) {
        // Handle file selection
        updateDisplay();
    }
};

updateDisplay();
```
