# Getting Started with Flipper Zero Development

## Prerequisites

Before you begin developing for the Flipper Zero, ensure you have the following:

### Hardware Requirements
- Flipper Zero device
- USB-C cable for programming
- Computer with Linux, macOS, or Windows (with WSL)

### Software Requirements
- Python 3.6 or higher
- Git
- Node.js (for JavaScript development)
- Text editor or IDE (VS Code recommended)

## Development Environment Setup

### 1. Install Flipper Build Tool (FBT)

FBT is the primary build tool for Flipper Zero development:

```bash
# Install FBT
pip install fbt

# Verify installation
fbt --version
```

### 2. Install Micro Flipper Build Tool (uFBT)

uFBT is a streamlined tool for user application development:

```bash
# Install uFBT
pip install ufbt

# Verify installation
ufbt --version
```

### 3. Clone the Firmware Repository

```bash
# Clone the official firmware
git clone --recursive https://github.com/flipperdevices/flipperzero-firmware.git
cd flipperzero-firmware

# Or clone Momentum firmware
git clone --recursive https://github.com/Next-Flip/Momentum-Firmware.git
cd Momentum-Firmware
```

### 4. Set Up JavaScript Development (Optional)

For JavaScript development with Momentum firmware:

```bash
# Install Node.js (if not already installed)
# Visit https://nodejs.org/ for installation instructions

# Create a new JavaScript application
npx @next-flip/create-fz-app-mntm@latest my-app
cd my-app
npm install
```

## Building and Flashing Firmware

### Building Firmware

```bash
# Build the firmware
fbt updater_package

# Build specific components
fbt firmware
fbt applications
fbt animations
```

### Flashing Firmware

```bash
# Flash firmware to device
fbt flash

# Flash with specific port
fbt flash COM3  # Windows
fbt flash /dev/ttyACM0  # Linux
fbt flash /dev/cu.usbmodem*  # macOS
```

### Building Applications

```bash
# Build a specific application
fbt application=my_app

# Build all applications
fbt applications
```

## Creating Your First Application

### C Application

1. **Create Application Directory**
```bash
mkdir -p applications_user/my_app
cd applications_user/my_app
```

2. **Create Application Files**

**my_app.c**:
```c
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>
#include <furi.h>

typedef struct {
    Gui* gui;
    ViewPort* view_port;
    FuriMessageQueue* event_queue;
    bool running;
} MyApp;

static void my_app_draw_callback(Canvas* canvas, void* context) {
    MyApp* app = (MyApp*)context;
    
    canvas_clear(canvas);
    canvas_set_font(canvas, FontPrimary);
    canvas_draw_string_aligned(canvas, 64, 32, AlignCenter, AlignCenter, "Hello, Flipper!");
    
    canvas_set_font(canvas, FontSecondary);
    canvas_draw_string_aligned(canvas, 64, 48, AlignCenter, AlignCenter, "Press Back to exit");
}

static void my_app_input_callback(InputEvent* input_event, void* context) {
    MyApp* app = (MyApp*)context;
    
    if(input_event->type == InputTypePress && input_event->key == InputKeyBack) {
        app->running = false;
    }
}

int32_t my_app_app(void* p) {
    UNUSED(p);
    
    MyApp* app = malloc(sizeof(MyApp));
    app->running = true;
    
    app->gui = furi_record_open(RECORD_GUI);
    app->view_port = view_port_alloc();
    app->event_queue = furi_message_queue_alloc(8, sizeof(InputEvent));
    
    view_port_draw_callback_set(app->view_port, my_app_draw_callback, app);
    view_port_input_callback_set(app->view_port, my_app_input_callback, app);
    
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

**my_app.h**:
```c
#pragma once

#include <furi.h>
#include <furi_hal.h>
#include <gui/gui.h>
#include <input/input.h>
#include <notification/notification.h>

int32_t my_app_app(void* p);
```

**application.fam**:
```ini
[App]
name=My App
appid=my_app
fap_version=1.0.0
fap_author=Your Name
fap_description=My first Flipper Zero application
fap_icon=icon.png
fap_category=Games
fap_web=your-website.com
fap_main_icon=icon.png
```

3. **Build and Flash**
```bash
# Build the application
fbt application=my_app

# Flash to device
fbt flash
```

### JavaScript Application

1. **Create Application Directory**
```bash
mkdir -p scripts/my_js_app
cd scripts/my_js_app
```

2. **Create Application File**

**my_js_app.js**:
```javascript
// Simple counter application
var counter = 0;

function updateDisplay() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 32, "Counter: " + counter, Align.Center, Align.Center);
    
    GUI.setFont(Font.Secondary);
    GUI.drawStringAligned(64, 48, "OK: +1, Back: -1", Align.Center, Align.Center);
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

3. **Load Script**
```bash
# Copy script to device
fbt flash

# Or use qFlipper to copy the .js file to the scripts folder
```

## Development Workflow

### 1. Development Cycle

1. **Write Code**: Create your application in C or JavaScript
2. **Build**: Compile your application using FBT or uFBT
3. **Flash**: Upload the firmware to your Flipper Zero
4. **Test**: Run your application on the device
5. **Debug**: Use logging and debugging tools to fix issues
6. **Iterate**: Repeat the cycle until your application works correctly

### 2. Debugging

#### C Debugging
```c
#include <furi.h>

// Use FURI_LOG for debugging
FURI_LOG_I("MyApp", "Application started");
FURI_LOG_D("MyApp", "Counter value: %d", counter);
FURI_LOG_E("MyApp", "Error occurred: %s", error_message);
```

#### JavaScript Debugging
```javascript
// Use print() for debugging
print("Application started");
print("Counter value: " + counter);
print("Error: " + error_message);
```

### 3. Testing

#### Unit Testing
```c
// Test individual functions
void test_counter_increment() {
    int counter = 0;
    increment_counter(&counter);
    assert(counter == 1);
}
```

#### Integration Testing
```c
// Test complete application flow
void test_app_flow() {
    // Test initialization
    // Test user input
    // Test display update
    // Test cleanup
}
```

## Common Development Patterns

### 1. State Management
```c
typedef struct {
    int state;
    int counter;
    bool running;
} AppState;

void update_state(AppState* state) {
    switch(state->state) {
        case STATE_INIT:
            // Initialize
            break;
        case STATE_RUNNING:
            // Main loop
            break;
        case STATE_EXIT:
            // Cleanup
            break;
    }
}
```

### 2. Event Handling
```c
void handle_input(InputEvent* event, AppState* state) {
    if(event->type == InputTypePress) {
        switch(event->key) {
            case InputKeyOk:
                // Handle OK
                break;
            case InputKeyBack:
                // Handle Back
                break;
        }
    }
}
```

### 3. Resource Management
```c
void cleanup_app(MyApp* app) {
    if(app->gui) {
        gui_remove_view_port(app->gui, app->view_port);
    }
    if(app->view_port) {
        view_port_free(app->view_port);
    }
    if(app->event_queue) {
        furi_message_queue_free(app->event_queue);
    }
    free(app);
}
```

## Best Practices

### 1. Memory Management
- Always free allocated memory
- Use FuriString for string operations
- Avoid memory leaks in long-running applications

### 2. Error Handling
- Check return values from functions
- Use appropriate error codes
- Handle edge cases gracefully

### 3. Performance
- Minimize screen updates
- Use efficient algorithms
- Avoid blocking operations in main loop

### 4. User Experience
- Provide clear feedback
- Handle input responsively
- Use appropriate fonts and layouts

## Troubleshooting

### Common Issues

1. **Build Errors**
   - Check syntax and includes
   - Verify application.fam file
   - Ensure all dependencies are available

2. **Flash Errors**
   - Check USB connection
   - Verify device is in DFU mode
   - Try different USB port or cable

3. **Runtime Errors**
   - Check memory allocation
   - Verify input handling
   - Use logging for debugging

### Getting Help

- [Flipper Zero Documentation](https://developer.flipper.net/)
- [Momentum Firmware Discord](https://discord.gg/momentum-fw)
- [GitHub Issues](https://github.com/flipperdevices/flipperzero-firmware/issues)
- [Community Forums](https://flipper.wiki/)

## Next Steps

1. **Explore Examples**: Look at existing applications in the firmware
2. **Read Documentation**: Study the API documentation
3. **Join Community**: Connect with other developers
4. **Build Projects**: Start with simple applications and work your way up
5. **Contribute**: Share your applications with the community

## Resources

- [Official Flipper Zero Documentation](https://developer.flipper.net/)
- [Momentum Firmware Documentation](https://momentum-fw.dev/)
- [Flipper Zero GitHub](https://github.com/flipperdevices/flipperzero-firmware)
- [Momentum Firmware GitHub](https://github.com/Next-Flip/Momentum-Firmware)
- [Awesome Flipper](https://awesome-flipper.com/)
