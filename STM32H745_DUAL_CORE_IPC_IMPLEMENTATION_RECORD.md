# STM32H745 Dual-Core Calculator IPC — Implementation Record

## Confirmed implementation

- Board: STM32H745I-DISCO.
- Application: calculator demonstrating inter-processor communication (IPC); separate from the CAN FD FOTA project.
- Cortex-M7: Zephyr RTOS; main application logic.
- Cortex-M4: bare-metal firmware; calculator processing and communication/peripheral responsibilities as described for this calculator implementation.
- Boot sequence: M7 starts first and releases M4 from reset.
- M4 development: separate STM32CubeIDE project.
- M4 programming/debug connection: STM32CubeIDE debugger through ST-LINK.
- M7 debugging: primarily UART logs; no independent debugger workflow was reported.
- Data exchange: shared SRAM.
- Synchronization: HSEM locking and HSEM interrupt callbacks.
- Cache coherency: shared SRAM region configured as non-cacheable using the M7 MPU.
- Request/response: M7 writes two operands and an operation request; M4 calculates and writes the result; M7 reads the result.
- Calculator operations: addition, subtraction, multiplication, division and additional operations. Additional operations were not itemized.
- Display: onboard LCD using the Zephyr LVGL module.
- Test observation: rapid consecutive requests were tested; no issues were observed.
- Error handling: no specific handling for division by zero or unsupported operation codes was implemented.

## Not yet specified

The following must not be invented: exact shared SRAM address and size, shared data structure, HSEM channel allocation, interrupt priority, MPU region attributes beyond non-cacheable configuration, LVGL version, exact additional operations, test duration/request rate, measured latency/throughput, and source-code details.

## Evidence checklist

Before publishing stronger performance or robustness claims, attach actual board photographs, sanitized source excerpts, M7/M4 build configuration, MPU/HSEM configuration, shared-memory definitions, and a short LCD demonstration recording.

The calculator IPC project is distinct from the STM32H745 CAN FD ECU firmware-update project.
