# Hari Krishna Dukka — Engineering Portfolio

Responsive dark-themed static portfolio built with HTML5, CSS3 and vanilla JavaScript.

## Included personal assets
- `assets/profile-photo.webp` — user-provided profile photograph.
- `assets/Hari_Krishna_Resume.pdf` — user-provided two-page resume.
- `assets/engineering-hero.png` — AI-generated illustrative engineering concept art. It is labelled as illustrative and is not presented as a photograph of the user's actual hardware.

## Run locally
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Content basis
Professional experience, skills, education, certifications and project summaries were aligned to the resume supplied by Hari. Technical case-study pages identify what evidence should be added and distinguish implementation claims from suggested verification. Review all details against source code, hardware and logs before public release.

## Before publishing
1. Verify email, phone, GitHub and LinkedIn links.
2. Check that the resume PDF is current and suitable for public sharing.
3. Add public repository links only for code you own and are permitted to share.
4. Add actual board photographs, sanitized logs and measured test results when available.
5. Never publish company-owned code, credentials, signing keys, private certificates or customer data.

## Deploy with GitHub Pages
1. Create a repository, e.g. `hari-engineering-portfolio`.
2. Upload the contents of this folder to the repository root.
3. Go to **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Use the URL GitHub Pages provides.

## Project structure
- `index.html` — portfolio content
- `styles.css` — dark responsive design
- `script.js` — mobile navigation and interactive project case studies
- `assets/` — photograph, resume and illustrative engineering artwork

## Stage 4 — architecture diagrams
Four editable vector SVG diagrams are included: BLE FOTA, CAN FD UDS update workflow, Linux SocketCAN virtual ECU and STM32H745 dual-core concept. They are conceptual explanatory diagrams, not as-built schematics or validation evidence. Confirm exact implementation details before making stronger claims.

## BLE FOTA technical deep dive
The portfolio now includes a dedicated BLE FOTA case study and conceptual sequence diagram. Resume-supported facts are separated from configuration details that must be verified. Before public release, replace unknowns with actual board / SDK versions, GATT setup, flash map, signing configuration, MCUboot mode and captured test evidence.

## BLE FOTA platform coverage: nRF52833 DK and nRF5340 DK
The user confirmed both boards were used. The BLE FOTA case study now separates the single-core nRF52833 and dual-core nRF5340 platform considerations. SoC memory capacities are sourced from Nordic product information and are not presented as available image-slot capacity. The nRF5340 documentation explicitly calls for identifying whether the update targets the application core only or also the network core. Confirm board target names, NCS version, partition maps, MCUboot mode, signing configuration and test logs before treating detailed configuration as as-built fact.

## User-confirmed BLE FOTA configuration
- nRF Connect SDK: 2.7.0
- Bootloader: MCUboot
- Boards: nRF52833 DK and nRF5340 DK
- nRF5340 scope: application-core image update only; network-core firmware update is not claimed.
The portfolio shows NCS configuration examples (`SB_CONFIG_BOOTLOADER_MCUBOOT=y` and `CONFIG_NCS_SAMPLE_MCUMGR_BT_OTA_DFU=y`) as reference snippets, not verified extracts from the user's source tree. Verify exact Kconfig/sysbuild settings and overrides against the project before representing them as as-built configuration.


## BLE FOTA — confirmed implementation details

- Platforms: nRF52833 DK and nRF5340 DK (application core only).
- SDK and bootloader: nRF Connect SDK 2.7.0 with MCUboot.
- Upgrade strategy: MCUboot test-and-confirm.
- Image checks: SHA-256 hashing and CRC validation of the complete uploaded firmware image.
- Custom GATT: application-specific control input used to trigger firmware validation.
- Mobile tools used: nRF Device Manager and nRF Connect for Mobile.

**Implementation boundary:** The exact SHA-256 digest comparison path, CRC implementation details, signing algorithm, and key-management method have not yet been verified. SHA-256 hashing and CRC checking are not, by themselves, proof of asymmetric digital-signature authentication.


## CAN FD ECU firmware-update — confirmed implementation

- STM32H745I-DISCO, Zephyr RTOS and MCUboot dual-bank test-and-confirm
- UDS (12 confirmed services) over ISO-TP over CAN/CAN FD
- Linux PC test node using an MKS CANable adapter
- Separate internal Flash download region and complete-image CRC validation
- Application confirms the new image using `boot_write_img_confirmed()`
- Failure scenarios tested: CAN FD interruption during transfer, reset/power interruption during download, invalid CRC/corrupted image, and rollback after an unsuccessful test boot

Confirmed observations: on CAN FD transfer interruption, the running application continues normally; after reset/power interruption during download, the existing firmware boots normally when power returns. Detailed procedures, logs and measured outcomes have not yet been provided.


Invalid-CRC firmware images are rejected while the existing firmware continues running.


When the candidate application fails to confirm during test boot, MCUboot boots the previous working application image on the next reset.


CAN FD bit rates: 500 kbps arbitration phase and 2 Mbps data phase.

CAN FD Bit Rate Switching (BRS) is enabled.

CAN FD firmware-transfer frames use a 64-byte payload.

ISO-TP Flow Control on the ECU side handles both Block Size (BS) and Separation Time minimum (STmin).

Firmware receive data is staged in a static RAM buffer before being written to internal Flash.


## STM32H745 dual-core calculator IPC

A separate calculator IPC case study has been added for the STM32H745I-DISCO. The user-confirmed design uses Zephyr on Cortex-M7, bare-metal firmware on Cortex-M4, shared SRAM, HSEM locking/interrupt notification, and a non-cacheable shared-memory MPU region. The calculator result is shown on the onboard LCD through Zephyr's LVGL module. The case study records the reported rapid-request test observation and explicitly notes the absence of specific divide-by-zero/unsupported-operation handling. See `STM32H745_DUAL_CORE_IPC_IMPLEMENTATION_RECORD.md`.

This calculator IPC project is separate from the CAN FD FOTA project. Unknown implementation details and unmeasured performance values are intentionally not claimed.


## Profile image
The portfolio profile image is `assets/professional-profile.png`, a professionally styled AI-generated portrait based on the profile image supplied for this portfolio. It should be reviewed by the owner before public use to ensure it remains a faithful likeness.
