# Flipper Zero with Momentum Firmware Development

This repository contains development resources and documentation for Flipper Zero with Momentum firmware.

## Overview

The Flipper Zero is a portable multi-tool device for pentesters and geeks in a toy-like body. It's equipped with multiple radio transmitters and receivers, allowing it to interact with access control systems, radio protocols, and more. The Momentum firmware extends the official firmware with additional features and enhanced capabilities.

## Hardware Specifications

### Core Components
- **Microcontroller**: STM32WB55 (ARM Cortex-M4 + Cortex-M0+)
- **Memory**: 1MB Flash, 256KB RAM
- **Display**: 128x64 monochrome LCD
- **Battery**: 3.3V Li-Po (1000mAh)
- **Charging**: USB-C

### Radio Modules
- **Sub-GHz**: CC1101 transceiver (300-928 MHz)
- **NFC**: PN532 (13.56 MHz)
- **Infrared**: IR LED + receiver
- **Bluetooth**: STM32WB55 built-in BLE

### Hardware Interfaces
- **GPIO Pins**: Multiple configurable pins
- **I2C**: For external modules
- **SPI**: For external modules
- **UART**: For communication
- **USB-C**: Power and data

## Momentum Firmware Features

### Enhanced Capabilities
- **Asset Packs**: Install animations, icons, and font themes without recompilation
- **Advanced Bluetooth Tools**: FindMy, Bad KB, BLE Spam
- **Expanded Protocol Support**: Weather, POCSAG, TPMS, rolling codes
- **Redesigned Interface**: Multiple menu styles, control center, advanced file browser
- **Momentum Settings App**: Comprehensive device configuration
- **Enhanced JavaScript API**: Extended modules for UsbDisk, Storage, GUI, BLE, SubGHz

### Key Improvements Over Official Firmware
- Better user interface and customization options
- More protocol support
- Enhanced JavaScript scripting capabilities
- Improved file management
- Advanced Bluetooth functionality

## Development Environment Setup

### Prerequisites
- Linux, macOS, or Windows with WSL
- Python 3.6+
- Git
- Node.js (for JavaScript development)

### Build Tools

#### Flipper Build Tool (FBT)
Primary build and debug toolkit for firmware development:
```bash
# Install FBT
pip install fbt

# Build firmware
fbt updater_package

# Flash firmware
fbt flash
```

#### Micro Flipper Build Tool (uFBT)
Streamlined toolkit for user application development:
```bash
# Install uFBT
pip install ufbt

# Create new application
ufbt create_app my_app

# Build application
ufbt build
```

### JavaScript Development

#### Momentum JavaScript SDK
For JavaScript application development with Momentum firmware:

```bash
# Create new application
npx @next-flip/create-fz-app-mntm@latest

# Navigate to project
cd my-flip-app

# Install dependencies
npm install

# Start development server
npm start
```

## Development Resources

### Official Documentation
- [Flipper Zero Developer Documentation](https://developer.flipper.net/flipperzero/doxygen/index.html)
- [Momentum Firmware Documentation](https://momentum-fw.dev/)
- [Awesome Flipper Resources](https://awesome-flipper.com/)

### Source Code Repositories
- [Official Flipper Zero Firmware](https://github.com/flipperdevices/flipperzero-firmware)
- [Momentum Firmware](https://github.com/Next-Flip/Momentum-Firmware)

### SDKs and Tools
- [Momentum JavaScript SDK](https://www.npmjs.com/package/@next-flip/fz-sdk-mntm)
- [Flipper Build Tool](https://github.com/flipperdevices/flipperzero-firmware/tree/dev/documentation/fbt)
- [Micro Flipper Build Tool](https://github.com/flipperdevices/flipperzero-firmware/tree/dev/documentation/uFBT)

## Project Structure

```
Flipper_Games/
├── README.md                 # This file
├── docs/                     # Documentation
│   ├── hardware/            # Hardware specifications
│   ├── api/                 # API documentation
│   ├── examples/            # Code examples
│   └── tutorials/           # Development tutorials
├── apps/                    # Flipper Zero applications
├── scripts/                 # JavaScript scripts
├── assets/                  # Icons, animations, fonts
└── tools/                   # Development tools
```

## Getting Started

1. **Set up development environment** using the tools mentioned above
2. **Clone the Momentum firmware** repository
3. **Install the Momentum JavaScript SDK** for JavaScript development
4. **Review the documentation** in the `docs/` directory
5. **Start with examples** in the `examples/` directory

## Community and Support

- [Momentum Firmware Discord](https://discord.gg/momentum-fw)
- [Flipper Zero Community](https://flipper.wiki/)
- [GitHub Issues](https://github.com/Next-Flip/Momentum-Firmware/issues)

## License

This project follows the same license as the official Flipper Zero firmware and Momentum firmware.
