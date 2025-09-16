# Flipper Zero Hardware Specifications

## Core Hardware

### Microcontroller
- **Model**: STM32WB55
- **Architecture**: ARM Cortex-M4 (main) + ARM Cortex-M0+ (radio)
- **Clock Speed**: 64 MHz (M4), 32 MHz (M0+)
- **Flash Memory**: 1 MB
- **RAM**: 256 KB
- **Operating Voltage**: 3.3V

### Display
- **Type**: Monochrome LCD
- **Resolution**: 128x64 pixels
- **Backlight**: White LED
- **Interface**: SPI

### Power
- **Battery**: 3.3V Li-Po, 1000mAh
- **Charging**: USB-C (5V input)
- **Battery Life**: 7+ days (standby), 2-3 hours (active use)
- **Power Management**: Built-in charging circuit

## Radio Modules

### Sub-GHz Transceiver
- **Chip**: CC1101
- **Frequency Range**: 300-928 MHz
- **Modulation**: ASK, FSK, GFSK, MSK, OOK
- **Power Output**: Up to +10 dBm
- **Sensitivity**: -110 dBm
- **Antenna**: External (removable)

### NFC/RFID
- **Chip**: PN532
- **Frequency**: 13.56 MHz
- **Standards**: ISO14443A/B, ISO15693, FeliCa
- **Read Range**: Up to 5cm
- **Antenna**: Internal coil

### Infrared
- **LED**: 940nm IR LED
- **Receiver**: TSOP4838 (38kHz)
- **Range**: Up to 10 meters
- **Protocols**: NEC, RC5, RC6, Samsung, Sony

### Bluetooth
- **Chip**: STM32WB55 built-in
- **Standard**: Bluetooth Low Energy (BLE) 5.0
- **Range**: Up to 100 meters
- **Antenna**: Internal

## Hardware Interfaces

### GPIO Pins
- **Total Pins**: 20+ configurable GPIO
- **Voltage**: 3.3V logic
- **Current**: 20mA per pin (max)
- **Pull-ups**: Software configurable

### Communication Interfaces
- **I2C**: 2-wire interface for external modules
- **SPI**: 4-wire interface for external modules
- **UART**: Serial communication
- **USB-C**: Power and data transfer

### Physical Connectors
- **GPIO Header**: 2x10 pin header (0.1" pitch)
- **USB-C**: Power and data
- **SD Card**: MicroSD slot (future expansion)

## Mechanical Specifications

### Dimensions
- **Length**: 100mm
- **Width**: 50mm
- **Thickness**: 20mm
- **Weight**: 100g (with battery)

### Controls
- **D-Pad**: 4-directional navigation
- **OK Button**: Center confirmation
- **Back Button**: Return/cancel
- **Side Buttons**: 2 additional inputs

### Housing
- **Material**: ABS plastic
- **Color**: Orange (default)
- **Protection**: IP54 (dust and splash resistant)

## Expansion Capabilities

### GPIO Expansion
- **Pin Count**: 20+ available pins
- **Voltage**: 3.3V
- **Current**: 20mA per pin
- **Interfaces**: I2C, SPI, UART, GPIO

### Future Modules
- **Camera Module**: Planned
- **GPS Module**: Planned
- **WiFi Module**: Planned
- **SD Card**: MicroSD slot available

## Power Consumption

### Standby Mode
- **Current**: ~50µA
- **Battery Life**: 7+ days

### Active Use
- **Current**: ~100mA
- **Battery Life**: 2-3 hours

### Radio Transmission
- **Sub-GHz**: ~20mA
- **NFC**: ~50mA
- **IR**: ~100mA
- **Bluetooth**: ~10mA

## Environmental Specifications

### Operating Temperature
- **Range**: -20°C to +60°C
- **Optimal**: 0°C to +40°C

### Storage Temperature
- **Range**: -40°C to +85°C

### Humidity
- **Operating**: 10% to 90% RH (non-condensing)
- **Storage**: 5% to 95% RH (non-condensing)

## Safety and Compliance

### Certifications
- **CE**: European Conformity
- **FCC**: Federal Communications Commission
- **IC**: Industry Canada
- **RoHS**: Restriction of Hazardous Substances

### Radio Compliance
- **Sub-GHz**: Compliant with local regulations
- **NFC**: ISO14443A/B compliant
- **Bluetooth**: BLE 5.0 compliant
- **IR**: Consumer IR protocols

## Development Considerations

### Memory Layout
- **Bootloader**: 32KB
- **Firmware**: ~800KB
- **User Data**: ~100KB
- **Free Space**: ~68KB

### Performance
- **CPU Usage**: Optimized for low power
- **Real-time**: Interrupt-driven architecture
- **Multitasking**: Cooperative multitasking
- **Timing**: Hardware timers available

### Debugging
- **SWD**: Serial Wire Debug interface
- **UART**: Debug output available
- **LED**: Status indication
- **Buzzer**: Audio feedback
