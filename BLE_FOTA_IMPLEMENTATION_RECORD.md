# BLE FOTA implementation record

## Confirmed details
- nRF Connect SDK: 2.7.0
- Bootloader: MCUboot
- Targets: nRF52833 DK and nRF5340 DK (application core only)
- Upgrade strategy: test-and-confirm
- Image checks: SHA-256 hashing and CRC validation of the complete uploaded firmware image
- Mobile tools: nRF Device Manager and nRF Connect for Mobile
- Custom GATT: application-specific control input to trigger firmware validation

## Not yet verified
- Where the SHA-256 digest is calculated and how it is compared
- Exact CRC algorithm and implementation
- Whether asymmetric image signing and public-key verification are configured
- Exact GATT service/characteristic UUIDs and payload format

## Technical wording
SHA-256 is a cryptographic hash; CRC is an error-detection check. Neither alone establishes publisher authentication. Do not describe the implementation as digitally signed unless the signing and verification configuration is confirmed.
