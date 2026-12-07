const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

const caseStudies = {
  dualcoreipc: {
    title: "STM32H745 Dual-Core Calculator IPC",
    status: "USER-CONFIRMED HARDWARE / FIRMWARE IMPLEMENTATION",
    summary: "A calculator application demonstrating request-response inter-processor communication on the STM32H745I-DISCO. Cortex-M7 runs Zephyr RTOS and sends operands plus an operation request to Cortex-M4, which runs bare-metal firmware, performs the calculation and returns the result. The result is displayed on the onboard LCD through Zephyr's LVGL module.",
    sections: [
      ["Core allocation and boot sequence", "Cortex-M7 handles the main application logic and starts first. M7 then releases Cortex-M4 from reset. Cortex-M7 runs Zephyr RTOS; Cortex-M4 runs bare-metal firmware developed as a separate STM32CubeIDE project."],
      ["IPC data path", "M7 writes two operands and an operation request into shared SRAM. M4 reads the request, executes the operation and writes the result back into shared SRAM. M7 reads the returned result and presents it through the LCD interface."],
      ["Synchronization and notification", "Hardware Semaphore (HSEM) is used for shared-memory locking and inter-core notification. The receiving core handles HSEM events through an interrupt callback. HSEM provides synchronization/notification; the actual request and response data are carried in shared SRAM."],
      ["Cache coherency", "The shared SRAM region is configured as non-cacheable through the Cortex-M7 MPU. This avoids relying on stale M7 data-cache lines when both cores access the shared data region."],
      ["Calculator functionality", "The implementation includes addition, subtraction, multiplication, division and additional operations. The exact additional operations have not been itemized. No specific handling was implemented for division by zero or unsupported operation codes."],
      ["Display integration", "The calculation result is displayed on the STM32H745I-DISCO onboard LCD using the Zephyr LVGL module."],
      ["Verification performed", "Rapid consecutive calculator requests were exercised. No issues were observed during the reported testing. This is a functional observation, not a quantified throughput, stress-test limit or formal reliability result."],
      ["Engineering considerations and known limitations", "HSEM locking and interrupt sequencing must be paired with a well-defined shared-memory data structure and ownership protocol. The project did not include specific invalid-operation or divide-by-zero handling. Exact SRAM address/size, data structure layout, HSEM channel allocation, interrupt priority, MPU region attributes, cache configuration, LVGL version, additional calculator operations and measured performance were not specified."],
      ["Evidence to add before public release", "Add a photograph of the actual STM32H745I-DISCO setup, sanitized M7/M4 source excerpts, HSEM interrupt callback implementation, MPU configuration, shared-memory structure, CubeIDE project/build settings, Zephyr build configuration and a short LCD demonstration video. Do not publish proprietary code or unverified measurements."]
    ],
    repo: "Add a public repository or sanitized demonstration only if the code is yours to share. The architecture diagram is explanatory; it is not a substitute for source-code or test evidence."
  },

  blefota: {
    title: "BLE Firmware Over-the-Air Update",
    status: "PROFESSIONAL EXPERIENCE / IMPLEMENTATION",
    summary: "The supplied resume describes BLE FOTA functionality developed using the Zephyr BLE stack, MCUboot and Zephyr MCUmgr/SMP on Nordic nRF platforms. It includes firmware image signing, wireless upload, image confirmation, rollback support and bootloader integration.",
    sections: [
      ["Architecture", "BLE client / mobile or host tool → BLE GATT transport → MCUmgr/SMP management protocol → image management subsystem → configured flash image slot → MCUboot validation and boot decision. Confirm the exact client application and image-slot layout from the implementation before publishing."],
      ["Platform distinction: nRF52833 DK", "The nRF52833 is a single-core 64 MHz Cortex-M4 SoC with 512 KB Flash and 128 KB RAM. Treat these as total SoC capacities, not free OTA storage. Record the exact board target, partition map, bootloader size, application size, image-slot capacity and peak RAM during BLE transfer."],
      ["Platform distinction: nRF5340 DK", "The nRF5340 has an application Cortex-M33 core with 1 MB Flash / 512 KB RAM and a network Cortex-M33 core with 256 KB Flash / 64 KB RAM. Identify whether your update targets the application-core image only or also includes network-core firmware. Document the build targets, image artifacts, flash maps and reboot / recovery sequence for the actual scope."],
      ["Cross-platform comparison", "Use the same test scenarios on both boards where the firmware features are equivalent, but report results separately. Do not compare raw transfer time without recording image size, BLE connection parameters, MTU / data length, PHY, client, SDK version and measurement method."],
      ["Implementation scope", "Document the custom GATT services and characteristics, SMP transport configuration, image upload flow, signing procedure, MCUboot configuration, image confirmation and rollback path. Separate features implemented by your firmware from capabilities provided by Zephyr and MCUboot."],
      ["Verification evidence to add", "Board and SoC revision; NCS / Zephyr versions; prj.conf and overlay excerpts; GATT service table; image upload logs; signed-image metadata; successful swap / confirmation log; interrupted-transfer and rollback test logs."],
      ["Engineering considerations", "BLE throughput and connection parameters, SMP chunk sizing, flash erase/program constraints, image-slot capacity, boot confirmation policy, power loss during upload, downgrade policy and cryptographic key handling."],
      ["Limitations", "Do not claim production-grade security solely because image signing is enabled. Document key storage, signing-key protection, anti-rollback configuration and recovery behaviour only where verified."]
    ],
    repo: "Add the public project URL if the source can be shared. Do not publish company-owned code, signing keys, certificates or internal configuration."
  },
  canfota: {
    title: "CAN FD ECU Firmware Update",
    status: "PROJECT / HOST-SIDE WORKFLOW",
    summary: "The resume describes a host-side firmware update workflow for an ECU using UDS services over CAN / CAN FD, with ISO-TP handling for diagnostic data transfer.",
    sections: [
      ["Architecture", "Host-side update application → CAN / CAN FD interface → ISO-TP transport → ECU diagnostic server → firmware download / programming path. Identify the exact ECU-side components implemented separately from the host workflow."],
      ["Implementation scope", "List only the UDS services actually supported by the host tool and ECU. Document addressing mode, CAN identifiers, ISO-TP flow control, block sequencing, payload sizing, timeout handling and negative-response handling."],
      ["Verification evidence to add", "CAN FD traces, diagnostic request/response log, supported service list, transfer block sizes, firmware image size, transfer timing and results of invalid sequence / interrupted transfer tests."],
      ["Engineering considerations", "Transport-layer segmentation, flow-control parameters, ECU programming session state, flash erase/program constraints, interrupted update recovery and image integrity verification."],
      ["Limitations", "A host-side download workflow does not by itself prove secure boot, authenticated firmware, atomic update or rollback. State which of these are implemented on the target ECU."]
    ],
    repo: "Add the specific public repository or a sanitized demonstration. The resume describes this as a host-side workflow."
  },
  virtualecu: {
    title: "Virtual ECU & Diagnostics",
    status: "SOFTWARE IMPLEMENTATION",
    summary: "A virtual ECU and diagnostic tester setup using Linux SocketCAN and vcan. The resume states that UDS diagnostic communication and ISO-TP handling were implemented and CAN Classic / CAN FD message flows were exercised.",
    sections: [
      ["Architecture", "Diagnostic tester process ↔ SocketCAN interface (vcan) ↔ virtual ECU process. The software layers should separate CAN frame I/O, ISO-TP transport, UDS service handling and ECU application state."],
      ["Implementation scope", "Describe ECU request/response behaviour, UDS services, ISO-TP addressing, segmentation and reassembly, timeout behaviour, CAN Classic / CAN FD frame support and tester-side flow."],
      ["Verification evidence to add", "vcan setup instructions, candump traces, sample diagnostic sessions, ISO-TP multi-frame transfer logs, CAN FD payload examples and test cases for negative responses / malformed frames."],
      ["Engineering considerations", "SocketCAN filtering, concurrent TX/RX, frame-length validation, ISO-TP sequence counters, flow-control timing, tester timeouts and deterministic ECU state transitions."],
      ["Limitations", "vcan is useful for software protocol validation but does not reproduce physical CAN electrical faults, arbitration under real bus load, transceiver behaviour, termination problems or EMC."]
    ],
    repo: "Add a public repository with build instructions, vcan setup steps and sample test logs."
  },
  canframework: {
    title: "CAN Communication Framework",
    status: "MICROCONTROLLER / MCP2515",
    summary: "A microcontroller-based CAN communication setup using MCP2515 modules. The resume describes configuring message IDs, transmitting and receiving frames, and analyzing traffic with TSMaster.",
    sections: [
      ["Architecture", "Arduino Mega 2560 application → SPI → MCP2515 CAN controller → external CAN transceiver → CAN bus. TSMaster is used as an external analysis / test tool."],
      ["Implementation scope", "Document SPI configuration, MCP2515 bit timing, acceptance filters, standard / extended IDs, payload construction, TX status, RX buffering and error handling. Confirm the transceiver model and bitrate from the actual hardware."],
      ["Verification evidence to add", "Hardware wiring diagram, MCP2515 register configuration, CAN IDs and payload table, TSMaster screenshots, transmitted / received frame captures and bus error observations."],
      ["Engineering considerations", "SPI throughput, controller RX buffer overflow, interrupt servicing, CAN bus termination, oscillator frequency assumptions and bitrate mismatch."],
      ["Limitations", "Do not claim CAN FD support for an MCP2515 implementation: MCP2515 is a Classical CAN controller. Keep this project distinct from the CAN FD host-side workflow."]
    ],
    repo: "Add a sanitized source repository and a clear hardware bill of materials."
  },
  adas: {
    title: "ADAS Perception Prototype",
    status: "SENSOR-INTEGRATION EXPERIMENT",
    summary: "A prototype integrating ultrasonic sensors, an IMU and camera modules for obstacle-detection experiments, using Arduino for hardware interfacing and Python / OpenCV for camera processing and real-time data handling.",
    sections: [
      ["Architecture", "Ultrasonic sensors + IMU → Arduino acquisition / serial output; camera → Python / OpenCV image processing; host application combines or displays sensor and vision information. Confirm whether sensor fusion was implemented or the streams were handled independently."],
      ["Implementation scope", "Describe sensor models, sampling rates, range conversion, IMU axes and units, camera resolution / frame rate, serial packet format and the actual obstacle-detection logic."],
      ["Verification evidence to add", "Wiring diagram, sensor data logs, camera-processing screenshots, serial protocol definition, test scenarios and measured detection distance / latency if recorded."],
      ["Engineering considerations", "Ultrasonic cross-talk, blind zones, sensor placement, IMU calibration, timestamp alignment, serial throughput, lighting variation and false detections."],
      ["Limitations", "An obstacle-detection prototype is not an automotive-qualified ADAS function. Do not claim vehicle-grade perception, sensor fusion performance or safety validation without supporting test evidence."]
    ],
    repo: "Add source code, a short demo video and example data only if available."
  },
  vision: {
    title: "Embedded Vision / Access-Control Prototype",
    status: "PYTHON / OPENCV + ARDUINO SERIAL INTEGRATION",
    summary: "A facial-recognition application using Python and OpenCV, integrated with Arduino through serial communication for an automotive access-control use case.",
    sections: [
      ["Architecture", "Camera → Python / OpenCV processing → recognition decision / application logic → serial command → Arduino controller → demonstrator output. Identify the actual recognition method and Arduino-side action."],
      ["Implementation scope", "Document camera input, preprocessing, face detection / recognition approach, decision threshold if applicable, serial baud rate, packet format, command validation and actuator / output behaviour."],
      ["Verification evidence to add", "Application screenshots, sample video, serial logs, test conditions, false-accept / false-reject observations and behaviour when the camera or serial link is unavailable."],
      ["Engineering considerations", "Lighting and pose sensitivity, dataset quality, threshold calibration, latency, serial framing, duplicate commands and fail-safe output state."],
      ["Limitations", "A prototype facial-recognition access-control demo is not a secure automotive keyless-entry system. Do not claim anti-spoofing, liveness detection or production security unless implemented and tested."]
    ],
    repo: "Add a public repository with setup instructions and a privacy-safe demonstration dataset."
  }
};

document.querySelectorAll("[data-project]").forEach(link => {
  link.addEventListener("click", () => {
    const item = caseStudies[link.dataset.project];
    if (!item) return;
    const target = document.getElementById("project-details");
    target.innerHTML = `
      <span class="section-index">${item.status}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      ${item.sections.map(([heading, body]) => `<h4>${heading}</h4><p>${body}</p>`).join("")}
      <h4>Repository / supporting material</h4><p>${item.repo}</p>
    `;
  });
});
