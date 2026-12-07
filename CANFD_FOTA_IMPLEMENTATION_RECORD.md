# CAN FD ECU firmware-update implementation record

## Confirmed implementation details
- Target hardware: STM32H745I-DISCO
- Host/test node: Linux PC
- CAN interface: MKS CANable USB-CAN adapter
- Diagnostic protocol: UDS, with 12 confirmed service IDs
- Transport: ISO-TP
- Data link: CAN / CAN FD
- RTOS: Zephyr
- Firmware storage: internal Flash, with a separate download region
- Image validation: CRC over the complete downloaded image
- Bootloader: MCUboot
- Upgrade strategy: dual-bank test-and-confirm
- Application confirmation: `boot_write_img_confirmed()`

## Confirmed failure scenarios tested
- CAN FD communication interruption during firmware transfer
- MCU reset or power interruption during download
- Invalid CRC / corrupted firmware image
- MCUboot rollback after an unsuccessful test boot

## Confirmed failure-test observations
- MCUboot test-boot failure handling: when the candidate application does not confirm itself, the device boots the previous working application image on the next reset. This rollback behavior was confirmed by the user.

- When CAN FD communication is interrupted during firmware transfer, the currently running application continues operating normally.
- When the MCU resets or power is interrupted during download, the existing firmware boots normally after power is restored; the incomplete image is not activated.
- When a corrupted firmware image with an invalid CRC is received, the update is rejected and the existing firmware continues running.

## Scope and evidence boundary
The failure scenarios are recorded as tested. The two observations above are user-confirmed. The exact test procedure, fault-injection method, observed logs, pass/fail criteria, recovery time, and measured results have not been supplied, so no quantitative reliability claim is made here. Outcomes for invalid-image handling and rollback have not yet been described in detail.

## UDS services confirmed for this STM32 project
- `0x10` Diagnostic Session Control
- `0x11` ECU Reset
- `0x14` Clear Diagnostic Information
- `0x19` Read DTC Information
- `0x22` Read Data By Identifier
- `0x27` Security Access
- `0x2E` Write Data By Identifier
- `0x31` Routine Control
- `0x34` Request Download
- `0x36` Transfer Data
- `0x37` Request Transfer Exit
- `0x3E` Tester Present

The separate Virtual ECU / SOVD implementation has its own service set and is not merged into this STM32 project record.

## CAN FD bit-rate configuration
- CAN FD bit timing: arbitration bitrate 500 kbps; data-phase bitrate 2 Mbps.

- CAN FD Bit Rate Switching (BRS): enabled.

- CAN FD firmware-transfer payload: 64 bytes per frame.

- ISO-TP Flow Control handling: Block Size (BS) and Separation Time minimum (STmin) are implemented on the ECU side.

- Firmware receive buffering: static RAM buffer before writing the image to internal Flash.
