# Momentum Firmware Specific Development

## Overview

Momentum firmware extends the official Flipper Zero firmware with additional features and enhanced capabilities. This guide covers the specific features and APIs available in Momentum firmware.

## Key Features

### Asset Packs
Momentum allows you to install custom animations, icons, and font themes without recompiling the firmware.

### Enhanced JavaScript API
Extended JavaScript modules provide additional functionality beyond the standard Flipper Zero API.

### Advanced Bluetooth Tools
- FindMy: Track your Flipper Zero
- Bad KB: Keyboard emulation
- BLE Spam: Bluetooth Low Energy spam

### Expanded Protocol Support
- Weather protocols
- POCSAG paging
- TPMS (Tire Pressure Monitoring)
- Rolling codes
- Enhanced NFC support

### Redesigned Interface
- Multiple main menu styles
- Control center with quick toggles
- Advanced file browser/manager
- Momentum Settings app

## Development Setup

### 1. Install Momentum JavaScript SDK

```bash
# Create new Momentum application
npx @next-flip/create-fz-app-mntm@latest my-momentum-app
cd my-momentum-app

# Install dependencies
npm install

# Start development server
npm start
```

### 2. Clone Momentum Firmware

```bash
# Clone the repository
git clone --recursive https://github.com/Next-Flip/Momentum-Firmware.git
cd Momentum-Firmware

# Build firmware
fbt updater_package
```

## Momentum-Specific APIs

### UsbDisk Module

The UsbDisk module allows you to work with USB mass storage devices:

```javascript
// Start USB mass storage
UsbDisk.start();

// Check if USB is connected
if(UsbDisk.isConnected()) {
    // Mount USB device
    UsbDisk.mount();
    
    // Copy files to USB
    UsbDisk.copyToUsb("internal/path", "usb/path");
    
    // Copy files from USB
    UsbDisk.copyFromUsb("usb/path", "internal/path");
    
    // Unmount USB device
    UsbDisk.unmount();
}

// Stop USB mass storage
UsbDisk.stop();
```

### Enhanced Storage Module

Extended file operations beyond the standard Storage module:

```javascript
// Copy files
Storage.copy("source.txt", "destination.txt");

// Move files
Storage.move("old_name.txt", "new_name.txt");

// Get file size
var size = Storage.getSize("file.txt");

// Get free space
var freeSpace = Storage.getFreeSpace();

// Recursive directory listing
var files = Storage.listRecursive("/");

// Find files by pattern
var jsFiles = Storage.findFiles("*.js");
```

### Advanced GUI Module

Enhanced GUI capabilities:

```javascript
// Draw bitmaps
GUI.drawBitmap(0, 0, bitmapData);

// Draw icons
GUI.drawIcon(0, 0, "icon_name");

// Draw progress bars
GUI.drawProgressBar(10, 10, 100, 20, 0.75); // 75% progress

// Start animations
GUI.startAnimation("animation_name");

// Stop animations
GUI.stopAnimation();

// Check if animating
if(GUI.isAnimating()) {
    // Handle animation
}

// Set backlight level (0-255)
GUI.setBacklight(128);

// Get current backlight level
var level = GUI.getBacklight();
```

### Momentum Settings

Access to Momentum-specific settings:

```javascript
// Get Momentum version
var version = Momentum.getVersion();

// Get asset pack info
var assetPacks = Momentum.getAssetPacks();

// Get main menu style
var menuStyle = Momentum.getMainMenuStyle();

// Set main menu style
Momentum.setMainMenuStyle("grid");

// Get GPIO pin assignments
var gpioPins = Momentum.getGpioPins();

// Set GPIO pin assignment
Momentum.setGpioPin(1, "GPIO_PIN_1");
```

## Advanced Bluetooth Features

### FindMy Implementation

```javascript
// Start FindMy service
BLE.startFindMy("MyFlipper");

// Check if FindMy is active
if(BLE.isFindMyActive()) {
    // Handle FindMy
}

// Stop FindMy
BLE.stopFindMy();
```

### Bad KB (Bad USB Keyboard)

```javascript
// Start Bad KB
BadKB.start();

// Type text
BadKB.type("Hello World");

// Press keys
BadKB.pressKey("ENTER");
BadKB.pressKey("TAB");
BadKB.pressKey("CTRL+C");

// Stop Bad KB
BadKB.stop();
```

### BLE Spam

```javascript
// Start BLE spam
BLESpam.start();

// Set spam data
BLESpam.setData("Spam Data");

// Stop BLE spam
BLESpam.stop();
```

## Protocol Extensions

### Weather Protocols

```javascript
// Read weather data
var weatherData = Weather.read();

// Get temperature
var temp = weatherData.temperature;

// Get humidity
var humidity = weatherData.humidity;

// Get pressure
var pressure = weatherData.pressure;
```

### POCSAG Paging

```javascript
// Start POCSAG receiver
POCSAG.start();

// Read POCSAG messages
var messages = POCSAG.readMessages();

// Stop POCSAG
POCSAG.stop();
```

### TPMS (Tire Pressure Monitoring)

```javascript
// Start TPMS scanner
TPMS.start();

// Read TPMS data
var tpmsData = TPMS.read();

// Get tire pressure
var pressure = tpmsData.pressure;

// Get tire temperature
var temperature = tpmsData.temperature;

// Stop TPMS
TPMS.stop();
```

## File Management

### Advanced File Browser

```javascript
// Create file browser
var browser = FileBrowser.create();

// Set current directory
browser.setDirectory("/");

// Get file list
var files = browser.getFiles();

// Navigate directory
browser.navigate("subdirectory");

// Go back
browser.goBack();

// Get current path
var path = browser.getCurrentPath();
```

### File Operations

```javascript
// Create directory
Storage.mkdir("new_directory");

// Remove directory
Storage.rmdir("old_directory");

// Rename file
Storage.rename("old_name.txt", "new_name.txt");

// Get file info
var info = Storage.getFileInfo("file.txt");
var size = info.size;
var modified = info.modified;
var isDirectory = info.isDirectory;
```

## Asset Management

### Asset Packs

```javascript
// Get available asset packs
var packs = AssetPacks.getAvailable();

// Install asset pack
AssetPacks.install("pack_name");

// Uninstall asset pack
AssetPacks.uninstall("pack_name");

// Get installed packs
var installed = AssetPacks.getInstalled();

// Check if pack is installed
if(AssetPacks.isInstalled("pack_name")) {
    // Use pack
}
```

### Custom Assets

```javascript
// Load custom icon
var icon = Assets.loadIcon("custom_icon.png");

// Load custom animation
var animation = Assets.loadAnimation("custom_anim.anim");

// Load custom font
var font = Assets.loadFont("custom_font.fnt");

// Use custom assets
GUI.drawIcon(0, 0, icon);
GUI.startAnimation(animation);
GUI.setFont(font);
```

## GPIO Configuration

### Pin Management

```javascript
// Get available GPIO pins
var pins = GPIO.getAvailablePins();

// Configure pin
GPIO.configurePin(1, "OUTPUT");

// Set pin state
GPIO.setPin(1, true);

// Read pin state
var state = GPIO.readPin(1);

// Configure pin as input
GPIO.configurePin(2, "INPUT");

// Set pull-up/pull-down
GPIO.setPull(2, "PULL_UP");
```

### I2C Communication

```javascript
// Initialize I2C
I2C.init();

// Write data to I2C device
I2C.write(0x48, [0x01, 0x02, 0x03]);

// Read data from I2C device
var data = I2C.read(0x48, 3);

// Close I2C
I2C.close();
```

### SPI Communication

```javascript
// Initialize SPI
SPI.init();

// Write data to SPI device
SPI.write([0x01, 0x02, 0x03]);

// Read data from SPI device
var data = SPI.read(3);

// Close SPI
SPI.close();
```

## Advanced Examples

### Custom Menu System

```javascript
var menuItems = [
    {name: "Item 1", action: function() { print("Item 1 selected"); }},
    {name: "Item 2", action: function() { print("Item 2 selected"); }},
    {name: "Item 3", action: function() { print("Item 3 selected"); }}
];

var selectedIndex = 0;

function drawMenu() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 10, "Custom Menu", Align.Center, Align.Center);
    
    for(var i = 0; i < menuItems.length; i++) {
        var y = 25 + i * 15;
        if(i === selectedIndex) {
            GUI.drawRbox(5, y - 2, 118, 12, 1);
            GUI.setColor(Color.White);
        }
        
        GUI.drawString(10, y, menuItems[i].name);
        
        if(i === selectedIndex) {
            GUI.setColor(Color.Black);
        }
    }
    
    GUI.update();
}

Input.onInput = function(key) {
    if(key === InputKey.Up) {
        selectedIndex = (selectedIndex - 1 + menuItems.length) % menuItems.length;
        drawMenu();
    } else if(key === InputKey.Down) {
        selectedIndex = (selectedIndex + 1) % menuItems.length;
        drawMenu();
    } else if(key === InputKey.Ok) {
        menuItems[selectedIndex].action();
    }
};

drawMenu();
```

### Data Logger

```javascript
var logData = [];
var isLogging = false;

function startLogging() {
    isLogging = true;
    var timer = Timer.create(1000, function() {
        if(isLogging) {
            var data = {
                timestamp: Date.now(),
                battery: System.getBatteryLevel(),
                temperature: System.getTemperature()
            };
            logData.push(data);
            
            // Save to file
            var logString = JSON.stringify(data) + "\n";
            Storage.write("log.txt", logString);
        }
    });
    Timer.start(timer);
}

function stopLogging() {
    isLogging = false;
}

function displayLog() {
    GUI.clear();
    GUI.setFont(Font.Primary);
    GUI.drawStringAligned(64, 10, "Data Logger", Align.Center, Align.Center);
    
    GUI.setFont(Font.Secondary);
    GUI.drawString(0, 25, "Entries: " + logData.length);
    GUI.drawString(0, 35, "Status: " + (isLogging ? "Logging" : "Stopped"));
    
    if(logData.length > 0) {
        var latest = logData[logData.length - 1];
        GUI.drawString(0, 45, "Battery: " + latest.battery + "%");
        GUI.drawString(0, 55, "Temp: " + latest.temperature + "°C");
    }
    
    GUI.update();
}

Input.onInput = function(key) {
    if(key === InputKey.Ok) {
        if(isLogging) {
            stopLogging();
        } else {
            startLogging();
        }
        displayLog();
    }
};

displayLog();
```

## Best Practices

### 1. Use Momentum Features Wisely
- Leverage asset packs for customization
- Use enhanced APIs when available
- Maintain compatibility with standard firmware

### 2. Performance Optimization
- Use efficient drawing techniques
- Minimize memory allocations
- Optimize for the Flipper Zero's constraints

### 3. User Experience
- Provide clear feedback
- Use appropriate animations
- Handle errors gracefully

### 4. Code Organization
- Separate concerns
- Use modular design
- Document your code

## Troubleshooting

### Common Issues

1. **API Not Available**
   - Check if you're running Momentum firmware
   - Verify API compatibility
   - Use fallback methods

2. **Asset Loading Errors**
   - Check asset file paths
   - Verify asset format
   - Ensure assets are installed

3. **GPIO Configuration Issues**
   - Check pin availability
   - Verify configuration
   - Test with simple examples

### Getting Help

- [Momentum Firmware Documentation](https://momentum-fw.dev/)
- [Momentum Discord](https://discord.gg/momentum-fw)
- [GitHub Issues](https://github.com/Next-Flip/Momentum-Firmware/issues)

## Resources

- [Momentum Firmware Source](https://github.com/Next-Flip/Momentum-Firmware)
- [Momentum JavaScript SDK](https://www.npmjs.com/package/@next-flip/fz-sdk-mntm)
- [Asset Packs](https://momentum-fw.dev/assets)
- [Community Examples](https://github.com/Next-Flip/Momentum-Firmware/tree/dev/applications_user)
