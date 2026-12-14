/**
 * product-specifications.js
 * Static technical specification dataset (`window.productSpecifications`).
 * Each entry maps a product `title` and reference `url` to a key-value map of
 * hardware specifications, read by `products.js` (for the Product Details modal)
 * and `admin.js` (as fallback specs when editing existing products).
 */
window.productSpecifications = [
    {
        "title":  "RS485 Converter",
        "url":  "https://iot.ilifesmart.com/product/485-Converter/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Radio Frequency":  "433MHz",
                               "Signal Range":  "200m (open field)",
                               "Dimensions":  "83.6*47.0*22.3mm",
                               "Weight":  "50g",
                               "Casing":  "ABS",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "AC 100-240V or DC12V",
                               "Standby Power Consumption":  "\u003c1.5W",
                               "Interfaces":  "AD+, BD-, GND, DC+, 5V output"
                           }
    },
    {
        "title":  "BLEND Curtain Controller PRO",
        "url":  "https://iot.ilifesmart.com/product/BLEND-Curtain-Controller-PRO/",
        "specifications":  {
                               "Model Number":  "LS240-WCN、LS240-GCN",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45°C",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "Live, Neutral, Curtain open, Curtain close",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Static Consumption":  "\u003c1.5W",
                               "Maximum Overload":  "200W",
                               "Color":  "White/Gray",
                               "Dimensions":  "86*86*36.5mm",
                               "Casing":  "Panel: ABS+PC, Control Accessory: PC",
                               "Radio Protocol":  "CoSS",
                               "Range(Open field)":  "200m"
                           }
    },
    {
        "title":  "BLEND Switch PRO",
        "url":  "https://iot.ilifesmart.com/product/BLEND-Switch-PRO/",
        "specifications":  {
                               "Product":  "BLEND Switch PRO (No Neutral)",
                               "Color":  "White/Gray/Black",
                               "Dimensions":  "86*86*36mm",
                               "Casing":  "Bottom Cover: PC; Top Cover: ABS+PC",
                               "Wiring":  "Live wire access, 1st line live wire exit, 2nd line live wire exit, 3rd line live wire exit",
                               "Control Unit":  "16A magnetic latching relay",
                               "Operating Temperature":  "-5~45°C",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "90V-250V AC, 5V-30V DC",
                               "Power Consumption":  "\u003c1mW",
                               "Maximum Overload":  "Resistive load: 500W per channel; Inductive/Capacitive load: 200W per channel",
                               "Indicator":  "16Milion colors, brightness adjusted",
                               "Radio Protocol":  "CoSS",
                               "Range (Open Field)":  "200m",
                               "Dimension":  "86*86*36mm",
                               "Material":  "Bottom Cover: PC; Top Cover: ABS+PC",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Battery Type":  "CR123A",
                               "Range(Open field)":  "200m"
                           }
    },
    {
        "title":  "BLEND Switch PRO (Metal)",
        "url":  "https://iot.ilifesmart.com/product/BLEND-Switch-PRO-Metal/",
        "specifications":  {
                               "Color":  "Red, Gold, Graphit, White",
                               "Dimension":  "86*86*36mm",
                               "Material":  "Metal",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Wiring":  "Live+Neutral",
                               "Operating Temperature":  "-5~45°C",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Power Consumption":  "\u003c0.6W",
                               "Maximum Overload":  "Resistive load: 500W per channel; Inductive/Capacitive load: 200W per channel",
                               "Radio Protocol":  "CoSS",
                               "Range (Open field)":  "200m",
                               "Ways":  "1/2/3"
                           }
    },
    {
        "title":  "CUBE Clicker",
        "url":  "https://iot.ilifesmart.com/product/CUBE-Clicker/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Dimension":  "38.4*38.4*14.6mm",
                               "Weight":  "20g",
                               "Casing":  "ABS+PC",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "1 Battery CR2450, 3V",
                               "Battery Life":  "Up to 1 year",
                               "Button":  "Control button, pairing button",
                               "Indicator":  "LED"
                           }
    },
    {
        "title":  "CUBE Door/Window Sensor",
        "url":  "https://iot.ilifesmart.com/product/CUBE-Door-Window-Sensor/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Dimensions":  "38.4*38.4*14.6mm",
                               "Weight":  "20g",
                               "Casing":  "ABS+PC",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5-90%",
                               "Power Supply":  "1 Battery CR2450, 3V",
                               "Static Consumption":  "\u003c1mW",
                               "Battery Life":  "Up to 1 year",
                               "Sensitive Element":  "Magnetic sensor, vibration sensor",
                               "Detection":  "Slide and shake detection of the door and window",
                               "Button":  "Customizable button, Pairing",
                               "Indicator":  "LED"
                           }
    },
    {
        "title":  "CUBE Environmental Sensor",
        "url":  "https://iot.ilifesmart.com/product/CUBE-Environmental-Sensor/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Weight":  "24g",
                               "Casing":  "ABS+PC",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "1 Battery CR2450, 3V",
                               "Static Consumption":  "\u003c1mW",
                               "Battery Life":  "Up to 1 year",
                               "Sensitive Element":  "Temperature sensor, Humidity sensor, Light sensor",
                               "Button":  "Pairing button",
                               "Indicator":  "LED",
                               "Display":  "LCD"
                           }
    },
    {
        "title":  "CUBE Switch Module",
        "url":  "https://iot.ilifesmart.com/product/CUBE-Switch-Module/",
        "specifications":  {
                               "Control Unit":  "8A magnetic latching relay (one way)",
                               "Size":  "42*32*16mm",
                               "Weight":  "1 way-20g, 2 ways-25g",
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Static Consumption":  "＜0.3W",
                               "Maximum Overload":  "Resistive load 300w per channel, inductive/capacitive lead:150w per channel",
                               "Indicator":  "LED",
                               "Button":  "Pairing button",
                               "Wiring":  "Live+Neutral",
                               "Casing":  "Flameresistant PC"
                           }
    },
    {
        "title":  "CUBE Switch Module PRO",
        "url":  "https://iot.ilifesmart.com/product/CUBE-Switch-Module-PRO/",
        "specifications":  {
                               "Control Unit":  "16A Magnetic latching relay",
                               "Size":  "47*44*22mm",
                               "Weight":  "50g",
                               "Ways":  "3",
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Static Consumption":  "＜0.3W",
                               "Maximum Overload":  "Resistive load 300w per channel, inductive/capacitive lead:150w per channel",
                               "Indicator":  "LED",
                               "Button":  "Pairing button",
                               "Wiring":  "Live+Neutral",
                               "Casing":  "Flameresistant PC"
                           }
    },
    {
        "title":  "CV Dimming Controller (CoSS)",
        "url":  "https://iot.ilifesmart.com/product/CV-Dimming-Controller-CoSS/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Casing":  "PC",
                               "Dimensions":  "88*38*22mm",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "0~90%",
                               "Input Voltage":  "DC12-48V",
                               "Output Voltage":  "Same as input voltage",
                               "Port":  "DCin(+)、GND、LED+、LED-C、LED-W",
                               "Maximum Load Current":  "6.25A",
                               "Static Power":  "\u003c0.2W"
                           }
    },
    {
        "title":  "DALI Controller",
        "url":  "https://iot.ilifesmart.com/product/DALI-Controller/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Installation":  "Recessed installation in maintenance, openings/inaccessible areas",
                               "Operating Voltage":  "DC 12V",
                               "Standby Power Consumption":  "\u003c1.5W",
                               "Supported DALI Devices":  "64 devices max",
                               "Supported DALI Scenes":  "16 scenes max",
                               "Supported DALI Groups":  "16 groups max",
                               "Dimension":  "83.6*47.0*22.3mm (L*W*H)",
                               "Weight":  "ABS",
                               "Casing":  "50g±1"
                           }
    },
    {
        "title":  "DC Tubular Motor (V2)",
        "url":  "https://iot.ilifesmart.com/product/DC-Tubular-Motor-V2-35/",
        "specifications":  {
                               "规格参数 Model Number":  "TP35-5/26EHU",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-15℃-55°C",
                               "Operating Humidity":  "5~75％",
                               "Interface":  "Live, Neutral, Curtain open, Curtain",
                               "Static Consumption":  "AC 100-240V 50/60Hz",
                               "Maximum Overload":  "\u003c1.5W",
                               "Dimensions":  "36.4*540.5mm",
                               "Casing":  "Aluminum alloys",
                               "Radio Protocol":  "CoSS",
                               "Signal Range (Open Field)":  "200m",
                               "Insulation Class":  "CLASS F"
                           }
    },
    {
        "title":  "DEFED Door/Window Sensor",
        "url":  "https://iot.ilifesmart.com/product/DEFED-Door-Window-Sensor/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Radio Frequency":  "433MHz",
                               "Signal Range":  "800m (open field)",
                               "Dimensions":  "Sensor: 22*22*89mm, Magnet: 10*12*89mm",
                               "Weight":  "44g",
                               "Casing":  "PC",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "1 Battery CR123A, 3V",
                               "Static Power Consumption":  "≤0.01mw",
                               "Battery Life":  "Up to 10 years",
                               "Sensitive Element":  "Magnetic sensor, temperature sensor",
                               "Activation Distance":  "2.5cm",
                               "Interface":  "NC interface for extended sensor",
                               "LED Indicator":  "LED×1"
                           }
    },
    {
        "title":  "DEFED Indoor Siren",
        "url":  "https://iot.ilifesmart.com/product/DEFED-Indoor-Siren/",
        "specifications":  {
                               "Installation":  "Wall mount",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Static Consumption":  "≤0.3mw",
                               "Interface":  "Interface for extended LED",
                               "Power Supply":  "2 Battery CR123A, 3V",
                               "Sound Volume":  "87~105dB at a distance of 1m",
                               "Buzzer Operating Frequency":  "3500 ± 500Hz",
                               "Radio Protocol":  "CoSS",
                               "Battery Life":  "Up to 5 years",
                               "Signal Range":  "800m (Open Field)",
                               "Net Weight":  "130g (with battery)",
                               "Dimension":  "85.6*85.6*34mm",
                               "Casing":  "ABS+PC"
                           }
    },
    {
        "title":  "DEFED Key Fob",
        "url":  "https://iot.ilifesmart.com/product/DEFED-Key-Fob/",
        "specifications":  {
                               "Dimension":  "74*39*11.9mm",
                               "Weight":  "19g",
                               "Casing":  "PC",
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "800 (open field)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "1 Battery CR2450, 3V",
                               "Battery Life":  "Up to 10 years",
                               "Standby Power":  "≤0.01mw",
                               "Indicator":  "LED"
                           }
    },
    {
        "title":  "DEFED Motion Sensor",
        "url":  "https://iot.ilifesmart.com/product/DEFED-Motion-Sensor/",
        "specifications":  {
                               "LED Indicator":  "Supported",
                               "Static Consumption":  "≤0.05mw",
                               "IR Detection Range":  "Up to 12m",
                               "IR Detection Angle":  "Up to 90°",
                               "Power Supply":  "Battery CR123A, 3V",
                               "Battery Life":  "Up to 7 years",
                               "Dimension":  "100*59.2*67.3mm (with bracket）100*59.2*50mm（sensor only）",
                               "Casing":  "ABS+PC",
                               "Net Weight (with battery)":  "110g (with battery)",
                               "Radio Protocol":  "CoSS",
                               "Signal Range(Open Field)":  "800m"
                           }
    },
    {
        "title":  "DEFED Smart Station",
        "url":  "https://iot.ilifesmart.com/product/DEFED-Smart-Station/",
        "specifications":  {
                               "Product":  "DEFED Smart Station",
                               "Color":  "White",
                               "Radio Protocol":  "CoSS, WiFi, ZigBee, 4G, Z-Wave",
                               "LED Indicator":  "Supported",
                               "Material":  "PC+ABS",
                               "Power Supply":  "DC 12V1A/ Battery Backup/ PoE",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Backup Battery":  "18650*2",
                               "Signal Range":  "500m (CoSS) (open field)",
                               "Weight":  "452g (Battery Included)/ 395g",
                               "Dimension":  "170*170*37mm",
                               "Casing":  "ABS+PC",
                               "Interface":  "DC/ RJ45/ SIM card slot (optional)"
                           }
    },
    {
        "title":  "DEFED Smart Station PRO",
        "url":  "https://iot.ilifesmart.com/product/DEFED-Smart-Station-PRO/",
        "specifications":  {
                               "Dimension":  "170*170*37mm (excluding antenna)",
                               "Casing":  "ABS+PC;",
                               "Radio Protocol":  "CoSS, WiFi, Zigbee/Matter, 4G; Z-Wave(optional);",
                               "Signal Range":  "400m without antenna, 800m with antenna (CoSS/Open field)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Interface":  "RJ45, DC Power supply, SIM card slot(optional)",
                               "Power Supply":  "DC12V 1A, Battery, PoE;",
                               "Battery Type":  "18650 battery*2 (should purchase separately);",
                               "Battery Life":  "18 hours battery backup power",
                               "Indicator":  "LED",
                               "Button":  "Power button, tamper button",
                               "Static Consumption":  "\u003c2.5W",
                               "Weight":  "452g (without antenna, with battery), 295g (without battery and antenna);"
                           }
    },
    {
        "title":  "Dimmer Motion Sensor Switch",
        "url":  "https://iot.ilifesmart.com/product/Dimmer-Motion-Sensor-Switch/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Dimension":  "120*70*47mm (with dimmer button), 68*40*27mm (flush-mount)",
                               "Weight":  "110g",
                               "Casing":  "Bottom cover: PC, Others: ABS+PC",
                               "Wiring":  "Live+Neutral",
                               "Control Unit":  "Triac control unit (one way)",
                               "Conpatible Lights":  "Filament, halogen, LED lamp or other lamp with triac control",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Static Consumption":  "\u003c1W",
                               "Maximum Overload":  "Resistive load: 250W, Inductive/Capacitive load: 200W",
                               "Button":  "Dimmer button (Pressable), Pairing\u0026Matching button, Safety button",
                               "Indicator":  "Dimmer indicator light",
                               "Motion Detection":  "Embeded montion sensor",
                               "Light Detection":  "Embeded light sensor"
                           }
    },
    {
        "title":  "Environmental Sensor (Gas/CO₂)",
        "url":  "https://iot.ilifesmart.com/product/Environmental-Sensor/",
        "specifications":  {
                               "of Gas Sensor Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Dimensions":  "71*71*32mm",
                               "Weight":  "55g",
                               "Casing":  "ABS",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Concentration Range":  "300~10000ppm, sensitivity adjustable",
                               "Power Supply":  "DC 5V",
                               "Power Consumption":  "100mW",
                               "Interface":  "Micro USB power supply*1",
                               "Button":  "Pairing button",
                               "Indicator":  "LED",
                               "Sound Alarm":  "Alarm sound pressure\u003e70db/m",
                               "Radio Protocol":  "CoSS",
                               "Detection":  "Concentrations of Carbon Dioxide"
                           }
    },
    {
        "title":  "General Controller",
        "url":  "https://iot.ilifesmart.com/product/General-Controller/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Dimensions":  "83.6*47.0*22.3mm",
                               "Weight":  "50g",
                               "Casing":  "ABS",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "DC 12V/24V",
                               "Standby Power":  "\u003c1.5W",
                               "Maximum Overload":  "3A",
                               "Interfaces":  "5 control modes, 3 interfaces maximum"
                           }
    },
    {
        "title":  "HA Interface Adaptor",
        "url":  "https://iot.ilifesmart.com/product/HA-Interface-Adaptor/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Dimension":  "92*32*18.7mm",
                               "Weight":  "29g",
                               "Casing":  "ABS+PC",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Operating Voltage":  "AC 100-240V 50/60Hz",
                               "Power Consumption":  "＜1W",
                               "Relay Overload":  "DC 30V 2A, AC 125V 0.5A",
                               "Interfaces":  "HA interface × 3, Relay interface × 3, Input indication interface × 3",
                               "Indicator Light":  "Pairing, Interface overall status (INFO), Interface status X 9",
                               "Installation":  "Wall mount"
                           }
    },
    {
        "title":  "Household Gas Detector (ZigBee)",
        "url":  "https://iot.ilifesmart.com/product/Household-Gas-Detector-ZigBee/",
        "specifications":  {
                               "Radio Protocol":  "ZigBee 3.0",
                               "Signal Range":  "80m (open field)",
                               "Dimensions":  "¢80×¢65x45mm",
                               "Weight":  "108g",
                               "Casing":  "PC, ABS",
                               "Operating Temperature":  "0~55℃",
                               "Operating Humidity":  "≤95%RH",
                               "Power Supply":  "AC 100–240V",
                               "Standby Current":  "\u003c100mA",
                               "Alarm Current":  "\u003c150mA",
                               "Detection Gas Type":  "Methane (natural gas)",
                               "Alarm Gas Concentration":  "8%LEL",
                               "Concentration Error Range":  "±3%LEL",
                               "Sound Alarm":  "Alarm sound pressure ≥70db (1m in front of the detector)"
                           }
    },
    {
        "title":  "Human Presence Sensor (Radar Detector, ZigBee)",
        "url":  "https://iot.ilifesmart.com/product/Human-Presence-Sensor-ZigBee/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m",
                               "Casing":  "ABS",
                               "Dimensions":  "Φ65xΦ52x49.5mm",
                               "Operating Temperature":  "0°C~50°C",
                               "Operating Humidity":  "-25℃~+80℃",
                               "Operating Voltage":  "AC 110V-240V 50/60Hz",
                               "Mounting Height":  "2.5-4m",
                               "Detection":  "0-4m,set via app",
                               "Hold Time":  "3-7200s,set via app",
                               "Detection Range (Radius) (Note 3)":  "Big motion: 3-4m, Minor motion: 2.5-3.5m, Breathing: 2.5-3.5m",
                               "Cut-out Size":  "Cut a hole of 55mm on the ceiling",
                               "Installation":  "Flush Mounted"
                           }
    },
    {
        "title":  "Independent Photoelectric Smoke Detector (ZigBee)",
        "url":  "https://iot.ilifesmart.com/product/Independent-Photoelectric-Smoke-Detector-ZigBee/",
        "specifications":  {
                               "Radio Protocol":  "ZigBee 3.0",
                               "Signal Range":  "50m (open field)",
                               "Dimensions":  "φ90*37mm",
                               "Weight":  "106g",
                               "Casing":  "PC, ABS",
                               "Operating Temperature":  "-10~50℃",
                               "Operating Humidity":  "≤95%RH",
                               "Power Supply":  "DC 3V (CR123A battery)",
                               "Standby Current":  "\u003c15uA",
                               "Alarm Current":  "\u003c40mA",
                               "Battery Life":  "More than three years (20times/day)",
                               "Remote Frequency":  "2.4GHz",
                               "Alarm Sound Pressure":  "≥80 dB, 3m in front of the smoke detecor"
                           }
    },
    {
        "title":  "Indoor Camera (5MP)",
        "url":  "https://iot.ilifesmart.com/product/Indoor-Camera-5MP/",
        "specifications":  {
                               "Imaging Device":  "1/3\"",
                               "Effective Pixels":  "5MP: 2688(H)×1664(V)",
                               "Scanning System":  "Progressive CMOS",
                               "Video Compression":  "H.265/H.264",
                               "Wi-Fi":  "IEEE802.11b/g/n",
                               "Video Compression Format":  "H.265/H.264",
                               "Video Quality Ajustment":  "128Kbps ~ 4Mbps",
                               "Operating Conditions":  "-10°C~+45°C, Less Than 95%RH",
                               "Ingress Protection":  "IP66",
                               "Power Supply":  "DC 5V1A",
                               "Power Consumption":  "\u003c 3.75W",
                               "Fixed Lens":  "3.6mm",
                               "Field of View":  "87°(H), 48°(V), 108°(D)",
                               "Night Vision":  "10m(33ft) Distance",
                               "Lens Type":  "8X Digital Zoom",
                               "Smart Features":  "Motion Detection, Human Detection, ; Configurable Region, Abnormal Sound Alarm",
                               "Dimension":  "77.4× 77.4 × 106.2mm",
                               "Weight":  "197g"
                           }
    },
    {
        "title":  "In-wall Air Quality Detector (ZigBee)",
        "url":  "https://iot.ilifesmart.com/product/In-wall-Air-Quality-Detector-ZigBee/",
        "specifications":  {
                               "Radio Protocol":  "ZigBee 3.0",
                               "Signal Range":  "80m (open field)",
                               "Dimensions":  "86*86*60mm",
                               "Weight":  "172g",
                               "Casing":  "PC, ABS",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "–10~55℃",
                               "Operating Humidity":  "≤95% (non-condensing)",
                               "Power Supply":  "AC 100-240V",
                               "Operating current":  "≤100mA",
                               "Sensor Type":  "PM2.5, temperature, humidity",
                               "PM2.5 Range":  "0~999ug/m3",
                               "Screen":  "TFT"
                           }
    },
    {
        "title":  "Motion Sensor PRO",
        "url":  "https://iot.ilifesmart.com/product/Motion-Sensor-PRO/",
        "specifications":  {
                               "Battery Type":  "CR123A",
                               "Standby Time":  "Up to 5 years",
                               "Operating voltage":  "DC 3V",
                               "Operating temperature":  "-5~45℃",
                               "Operating humidity":  "5~90%",
                               "Radio Protocol":  "CoSS",
                               "Signal Range（Open Field）":  "200m",
                               "Dimensions":  "66*42*25mm",
                               "Weight":  "ABS",
                               "Casing":  "24g(without batteries)"
                           }
    },
    {
        "title":  "Nature",
        "url":  "https://iot.ilifesmart.com/product/Nature/",
        "specifications":  {
                               "Product":  "Nature - Smart Control Panel",
                               "Dimension":  "Exposed dimension: 342*122*16.3mm; Backbox dimension: 335*114*70mm",
                               "Casing":  "Aircraft aluminum",
                               "Network":  "Wi-Fi 2.4GHz/ Ethernet",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Interface":  "Live, Neutral, Earth wire in / Ethernet RJ45 / HDMI in / USB",
                               "Weight":  "1260g (panel only)",
                               "Screen":  "10.25 inch touch screen, 1920×720",
                               "CPU":  "4 Core ARM",
                               "Oprating System":  "Android 11",
                               "Speaker":  "Supported",
                               "Microphone":  "Supported",
                               "Installation":  "In-wall concealed with pre-embeddedback box (standard)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Consumption":  "\u003c20W",
                               "Button":  "Customizable scene-switch button×4, power button",
                               "RAM":  "2GB"
                           }
    },
    {
        "title":  "Nature 7 PRO",
        "url":  "https://iot.ilifesmart.com/product/Nature-7-PRO/",
        "specifications":  {
                               "Color":  "Matte grey/White",
                               "Dimensions":  "Exposed dimension: 249*113*16mm, Whole dimension: 249*113*28.6mm",
                               "Weight":  "525g",
                               "Casing":  "PC",
                               "Installation":  "In-wall concealed with pre-embedded box (standard)",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "DC 12V/PoE 48V",
                               "Power Consumption":  "DC 12V/PoE 48V",
                               "Interface":  "RJ45×1, Extension (1+8way sense, RS485)",
                               "Button":  "Customizable scene-switch button×4, Power button",
                               "Screen":  "7 inch touch screen",
                               "Resolution":  "1024×600 (IPS)",
                               "CPU":  "4 Core A55",
                               "RAM":  "2GB",
                               "Oprating System":  "Android 11",
                               "Speaker":  "Yes",
                               "Microphone":  "Yes",
                               "Network":  "Wi-Fi 2.4GHz, LAN port, Zigbee, CoSS"
                           }
    },
    {
        "title":  "Nature Mini L",
        "url":  "https://iot.ilifesmart.com/product/Nature-Mini-L/",
        "specifications":  {
                               "Radio Protocol":  "Nature Mini L",
                               "Signal Range":  "200m (open field)",
                               "Dimensions":  "Outside the wall: 120*70*11mm Overall: 120*70*36.5mm",
                               "Casing":  "Bottom Cover: PC; Top Cover: ABS+PC",
                               "Installation":  "In-wall concealed with 120 back box",
                               "Wireless Protocol":  "Wi-Fi / CoSS / ZigBee",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Power Consumption":  "＜0.6W",
                               "Maximum Overload":  "Resistive Load: 500W per channel Inductive/Capacitive Load: 200W per channel",
                               "Network":  "WiFi 2.4GHz+5GHz",
                               "Interface":  "Live/Neutral/Light1/Light2/Light3 wire in",
                               "Screen":  "4 inch",
                               "Resolution":  "480*800",
                               "Operation System":  "Linux",
                               "Microphone":  "Yes",
                               "Speaker":  "Yes"
                           }
    },
    {
        "title":  "Nature Mini PRO",
        "url":  "https://iot.ilifesmart.com/product/Nature-Mini-PRO/",
        "specifications":  {
                               "Color":  "White/Gray/Black",
                               "Dimensions":  "Outside the wall: 86*86*11mm; Whole product: 86*86*36mm",
                               "Casing":  "Bottom Cover: PC; Top Cover: ABS+PC",
                               "Wireless Protocol":  "Wi-Fi / CoSS / ZigBee",
                               "Signal Range":  "200m",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "AC 100-240V 50/60Hz , POE (Optional)",
                               "Power Consumption":  "＜0.6W",
                               "Maximum Overload":  "Resistive Load 500W (One Way); Capacitive/Reductive Load 200W (One Way)",
                               "Network":  "Wi-Fi 2.4GHz+5GHz",
                               "Wiring":  "Live/Neutral/Light1/Light2/Light3 wire",
                               "Screen":  "4 inch",
                               "Resolution":  "480*480",
                               "Operation System":  "Linux",
                               "Speaker":  "Yes"
                           }
    },
    {
        "title":  "Nature Mini PRO (PoE)",
        "url":  "https://iot.ilifesmart.com/product/Nature-Mini-PRO-PoE/",
        "specifications":  {
                               "Color":  "White/Gray/Black",
                               "Dimension":  "Projection Size: 86*86*11mm; Overall Dimensions: 86*86*36mm",
                               "Casing":  "Flameresistant PC",
                               "Interface":  "PoE, DC In +12V, GND",
                               "Speaker":  "Supported",
                               "Microphone":  "Supported",
                               "Device Capacity":  "500",
                               "Remote Control":  "Supported",
                               "Power Supply":  "48V PoE / DC 12V",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Screen":  "4 inch, 480*480",
                               "Radio Protocol":  "CoSS, Wi-Fi, Zigbee",
                               "Signal Range":  "200m (CoSS/Open field)"
                           }
    },
    {
        "title":  "Nature Mini PRO (Thermostat)",
        "url":  "https://iot.ilifesmart.com/product/Nature-Mini-PRO-Thermostat/",
        "specifications":  {
                               "Model Number":  "LS268-WT1/GT1",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Network":  "Wi-Fi 2.4GHz/5GHz",
                               "Interface":  "Low, Med, High, Val1, Val2, Live, Neutral",
                               "Screen":  "4 inch",
                               "Resolution":  "480*480",
                               "Operation System":  "Linux",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Speaker":  "Yes",
                               "Color":  "White/Gray",
                               "Dimension":  "Outside the wall: 86*86*11mm; Whole product: 86*86*36mm",
                               "Casing":  "Flameresistant PC",
                               "Net Weight":  "156.8g(1 way) / 165.3g(2 way) / 173.9g(3 way)",
                               "Gross Weight":  "226.1g(1 way) / 234.2g(2 way) / 242.8g(3 way)",
                               "Radio Protocol":  "CoSS, ZigBee, Wi-Fi",
                               "Signal Range(Open Field)":  "200m",
                               "Controllable Devices":  "Switches, lights, curtain motors, tubular motors, underfloor thermostats, fan coil thermostat, air conditioner gateways, electrical appliances(via SPOT-universal infrared controllers), etc."
                           }
    },
    {
        "title":  "Nature Switch",
        "url":  "https://iot.ilifesmart.com/product/Nature-Switch/",
        "specifications":  {
                               "Wiring":  "Live+neutral",
                               "Control Unit":  "16A magnetic latching relay",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Maximum Overload":  "Resistive load 500W (one way), Capacitive/Reductive load 200W (one way)",
                               "LED Indicator":  "16Million colors",
                               "Radio Protocol":  "CoSS",
                               "Signal Range (Open Field)":  "200m",
                               "Color":  "White glass+white frame / Black glass+white frame / Black glass+gray frame",
                               "Dimension":  "86*86*35mm",
                               "Weight":  "126g(1 way), 138g(2 way), 150g(3 way)",
                               "Casing":  "Bottom cover: PC, top cover: ABS+PC, front panel: glass"
                           }
    },
    {
        "title":  "Nature Switch (Heavy Duty)",
        "url":  "https://iot.ilifesmart.com/product/Nature-Switch-Heavy-Duty/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Color":  "White/Gray Frame Black Glass",
                               "Dimension":  "Outside the wall:86*86*11mmWhole product:86*86*37.5mm",
                               "Casing":  "Flameresistant PC",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "L in, L out, N in, N out, Earth",
                               "Indicator":  "Customizable RGB LED icon",
                               "Power Supply":  "AC 100-240V~ 20A"
                           }
    },
    {
        "title":  "Nature Switch L",
        "url":  "https://iot.ilifesmart.com/product/Nature-Switch-L/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Dimension":  "Outside the wall:70*120*11mm, Whole product:70*120*37mm",
                               "Casing":  "PC+ABS",
                               "Installation":  "In-wall concealed with 120 back box",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "L out 1 2 3, L in, N",
                               "Power Supply":  "AC 100-240V～50/60Hz",
                               "Static Consumption":  "\u003c0.6W",
                               "Maximum Overload":  "Resistive load 500W, Capacitive load 200VA"
                           }
    },
    {
        "title":  "Nature Switch (Matte)",
        "url":  "https://iot.ilifesmart.com/product/Nature-Switch-Matte/",
        "specifications":  {
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45°C",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "L out 1 2 3. Lin, N",
                               "Power Supply":  "AC 100-240V ~ 50/60Hz",
                               "Static Consumption":  "\u003c0.6W",
                               "Maximum Overload":  "Resistive load 500W; Capacitive load 200VA",
                               "Radio Protocol":  "CoSS",
                               "Signal Range (open field)":  "200m(CoSS)",
                               "Color":  "Grey frame with black glass/ grey frame with; white glass/ white frame with white glass",
                               "Dimension":  "Outside the wall : 86*86*11mm; Whole; product: 86*86*36mm",
                               "Casing":  "PC+ABS"
                           }
    },
    {
        "title":  "Nature Thermostat (24V System)",
        "url":  "https://iot.ilifesmart.com/product/Nature-Thermostat/",
        "specifications":  {
                               "Model Number":  "LS220-WT2/LS220-GT2",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "Y, W, G, C, R",
                               "Screen":  "LCD",
                               "Power Supply":  "AC24V",
                               "Radio Protocol":  "CoSS",
                               "Signal Range (Open Field)":  "200m",
                               "Color":  "White Frame White Glass; Gray Frame Black Glass",
                               "Dimension":  "Outside the wall: 86*86*11mm; Whole product: 86*86*36mm",
                               "Casing":  "Flameresistant PC"
                           }
    },
    {
        "title":  "Nature X PRO",
        "url":  "https://iot.ilifesmart.com/product/Nature-X-PRO/",
        "specifications":  {
                               "Radio Protocol":  "CoSS, Zigbee, Wi-Fi",
                               "Signal Range":  "200m (CoSS) (Open Field)",
                               "Casing":  "ABS + Zinc alloy",
                               "Size":  "143*112*98mm",
                               "Weight":  "900g",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "CPU":  "Quad-core Cortex-A7",
                               "Interface":  "Type-C Power input",
                               "LED Indicator":  "9+4 16 million colors LED",
                               "Screen":  "1.39 inch",
                               "Resolution":  "454*454",
                               "Input":  "DC 5V 2A",
                               "Sensor":  "Temperature sensor, Humidity sensor, CO₂ sensor, PM2.5 sensor",
                               "Microphone":  "Yes",
                               "Speaker":  "Yes",
                               "CO2 sensor":  "0~500ug/m3",
                               "PM2.5 sensor":  "400~2000ppm",
                               "Content":  "Nature X PRO, USB-C cable, User\u0027s guide",
                               "Operation System":  "Android"
                           }
    },
    {
        "title":  "Outdoor Camera",
        "url":  "https://iot.ilifesmart.com/product/Outdoor-Camera/",
        "specifications":  {
                               "Dimension":  "70*70*184mm;",
                               "Weight":  "411g",
                               "Casing":  "Aluminium alloy",
                               "Resolution":  "1920 × 1080",
                               "Fov":  "110°",
                               "Night View":  "IR 15m",
                               "Compression":  "H.264",
                               "Interface":  "Power port/Ethernet port/PoE power port/Antenna port/TF card slot",
                               "Network":  "Wi-Fi (2.4GHz)",
                               "Power Supply":  "DC 12V",
                               "Ingress Protection":  "IP66"
                           }
    },
    {
        "title":  "Polar Switch",
        "url":  "https://iot.ilifesmart.com/product/Polar-Switch/",
        "specifications":  {
                               "for Single Live Version Product":  "Polar Switch (Single Live)",
                               "Wiring":  "Live+Neutral",
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Way":  "1/2/3 ways for choice",
                               "Weight":  "1way-121g, 2 ways-127g, 3 ways-133g",
                               "Dimension":  "120*70*35mm",
                               "Casing":  "Bottom Cover:PC, Top Cover:ABS+PC",
                               "Control Unit":  "16A magnetic latching relay",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "AC 100-240V 50/60Hz",
                               "Static Consumption":  "＜0.6W",
                               "Maximum Overload":  "Resistive load 500W (one way）Capacitive/Reductive load 200W (one way)",
                               "Battery Type":  "CR123A",
                               "Battery Lfie":  "5 years",
                               "Product":  "Polar Switch (Live \u0026 Neutral)",
                               "Ways":  "1/2/3 ways"
                           }
    },
    {
        "title":  "Silent Track Curtain Motor",
        "url":  "https://iot.ilifesmart.com/product/Silent-Track-Curtain-Motor/",
        "specifications":  {
                               "Model":  "BCM500DS",
                               "Casing":  "Aluminum Alloy",
                               "Dimension":  "50mm*55mm*315mm",
                               "Rated Torque":  "1.2 N.m",
                               "Moving Speed":  "12cm/s",
                               "Power Consumption":  "40W",
                               "Power Supply":  "AC100-240V 50/60Hz",
                               "Maximal Load":  "50Kg",
                               "Ingress Protection":  "IP20",
                               "Insulation Class":  "CLASS F",
                               "Signal Range":  "200m (open field )",
                               "Radio Protocol":  "CoSS"
                           }
    },
    {
        "title":  "Smart Central Air-conditioning Gateway",
        "url":  "https://iot.ilifesmart.com/product/Smart-Central-Air-conditioning-Gateway/",
        "specifications":  {
                               "Model Number":  "LS175",
                               "Operating Temperature":  "-20~85℃",
                               "Operating Humidity":  "\u003c80%",
                               "Power Supply":  "DC 12V",
                               "Static Consumption":  "\u003c1.2W",
                               "Indicator":  "Indicator",
                               "Display":  "Backlit display",
                               "Interface":  "Control output*14, DC power in, RJ45",
                               "Button":  "Dial switch*2, Set, Up, Down",
                               "Radio Protocol":  "CoSS",
                               "Signal Range (Open Field)":  "100m",
                               "Mode":  "Cooling / heating / ventilation / dehumidification",
                               "Temperature Range":  "19-30℃",
                               "Set Stepping":  "1℃",
                               "Dimensions":  "105*86*58mm",
                               "Weight":  "200g",
                               "Casing":  "Flameresitant ABS"
                           }
    },
    {
        "title":  "Smart Curtain Motor",
        "url":  "https://iot.ilifesmart.com/product/Smart-Curtain-Motor/",
        "specifications":  {
                               "Model Number":  "LS133WH",
                               "Moving Speed":  "14cm/s",
                               "Rated Torque":  "1.2Nm",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Ingress Protection":  "IP40",
                               "Power Supply":  "AC 100V-240V 50/60Hz",
                               "Power Consumption":  "13W",
                               "Power Cable Length":  "125cm",
                               "Interface":  "Serial port, Weak Current switch interface",
                               "Indicator":  "LED",
                               "Maximal Track Length":  "8m",
                               "Maximal Load":  "50Kg",
                               "Radio Protocol":  "CoSS",
                               "Signal Range（Open Field）":  "100m",
                               "Dimensions":  "365*60*50mm",
                               "Weight":  "1.3KG",
                               "Casing":  "Aircraft aluminum",
                               "Button":  "Reset/Receiver pairing button, Smart station pairing button"
                           }
    },
    {
        "title":  "Smart Curtain Motor V2",
        "url":  "https://iot.ilifesmart.com/product/Smart-Curtain-Motor-V2/",
        "specifications":  {
                               "Model Number":  "MP60",
                               "Rated Voltage":  "AC100-240V 50/60Hz",
                               "Weight-bearing Overload":  "40Kg",
                               "Levels Of Protection":  "IP41",
                               "Insulation Grade":  "CLASS F",
                               "Accreditation":  "CE/CCC/ROSH",
                               "Dimension":  "50.6mm*60mm*275mm",
                               "Casing":  "Alufer",
                               "Rating Torque":  "1.5 N.m",
                               "Unloaded Speed":  "75(factory default)/85/95rpm",
                               "Radio Protocol":  "CoSS",
                               "Signal Range(Open Field)":  "200m"
                           }
    },
    {
        "title":  "Smart Door Lock C200",
        "url":  "https://iot.ilifesmart.com/product/Smart-Door-Lock-C200/",
        "specifications":  {
                               "Color":  "Black/Gold",
                               "Dimension":  "360*73*23mm",
                               "Casing":  "Aluminum alloys + IML",
                               "Radio Protocol":  "CoSS",
                               "Range":  "200m (open field)",
                               "Unlocking Ways":  "Fingerprint/Password/Mechanical Key /LifeSmart App/Electronic Encryption Card",
                               "User Capacity":  "50 groups",
                               "Fingerprint Reader":  "Semiconductor sensor",
                               "Password Input":  "Touch key",
                               "Password Function":  "Virtual password; Password protection",
                               "Chip System":  "Dual CPU and dual system",
                               "Fingerprint Identification Time":  "\u003c 0.5s",
                               "Up-down Hook":  "Support",
                               "Cylinder Lock":  "Grade C",
                               "Mechanical Keys":  "2",
                               "Power Supply":  "4 AA dry batteries; Type-C emergency power supply",
                               "Operating Temperature":  "-25°C-70°C",
                               "Suitable Door Thickness":  "40-120mm",
                               "Suitable Lock Body":  "J6068 (Standard)"
                           }
    },
    {
        "title":  "Smart Plug (CoSS EU \u0026 FR, with Monitor Energy Usage)",
        "url":  "https://iot.ilifesmart.com/product/Smart-Plug-CoSS-EU-FR/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Dimension":  "61*61*84mm",
                               "Weight":  "95g",
                               "Casing":  "PC",
                               "Installation":  "Plug and play",
                               "Operating Temperature":  "-5 ~ 45℃",
                               "Operating Humidity":  "5 ~ 90%",
                               "Operating Voltage":  "AC 100 ~ 240V 50/60Hz",
                               "Operating Frequency":  "433 MHz",
                               "Maximum Load":  "3400W (16A)",
                               "Power Consumption":  "\u003c0.6W",
                               "Socket Standard":  "EU \u0026 FR socket",
                               "Certification":  "CE"
                           }
    },
    {
        "title":  "Smart Plug (ZigBee UK, with Monitor Energy Usage)",
        "url":  "https://iot.ilifesmart.com/product/Smart-Plug-ZigBee-UK/",
        "specifications":  {
                               "Radio Protocol":  "ZigBee 3.0",
                               "Signal Range":  "50m (open field)",
                               "Dimension":  "58*58*56mm",
                               "Weight":  "73g",
                               "Casing":  "PC",
                               "Installation":  "Plug and play",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Operating Voltage":  "AC 100-240V 50/60Hz",
                               "Operating Frequency":  "2400～2483.5MHz",
                               "Maximum Load":  "3120W(13A)",
                               "Power Consumption":  "＜1.3W",
                               "Socket Standard":  "UK Socket"
                           }
    },
    {
        "title":  "Smart Plug (ZigBee US, with Monitor Energy Usage)",
        "url":  "https://iot.ilifesmart.com/product/Smart-Plug-ZigBee-US/",
        "specifications":  {
                               "Radio Protocol":  "ZigBee 3.0",
                               "Signal Range":  "50m (open field)",
                               "Dimension":  "83*37*52mm",
                               "Weight":  "73g",
                               "Casing":  "PC+ABS(V0 Fire-protection)",
                               "Installation":  "Plug and play",
                               "Operating Temperature":  "-20℃-+50℃",
                               "Operating Humidity":  "\u003c80%",
                               "Operating Voltage":  "AC 100-240V 50/60Hz",
                               "Operating Frequency":  "2400～2483.5MHz",
                               "Maximum Load":  "1800W(16A)",
                               "Power Consumption":  "≤0.4W",
                               "Socket Standard":  "US Socket",
                               "Certification":  "CE, FCC"
                           }
    },
    {
        "title":  "Smart Station",
        "url":  "https://iot.ilifesmart.com/product/Smart-Station/",
        "specifications":  {
                               "Product":  "Smart Station",
                               "Color":  "White",
                               "Protocol":  "CoSS/ CoSS+ZigBee/ CoSS+Z-wave",
                               "Signal Distance":  "CoSS: 400m / ZigBee: 50m / Z-wave: 50m",
                               "Power Supply":  "DC 5V",
                               "Dimension":  "110.8*110.8*28mm",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%"
                           }
    },
    {
        "title":  "Smart Switch Air",
        "url":  "https://iot.ilifesmart.com/product/Smart-Switch-Air/",
        "specifications":  {
                               "Color":  "White",
                               "Dimension":  "Outside the wall: 86*86*8mm; Whole product: 86*86*34mm",
                               "Casing":  "PC",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5℃～45°C",
                               "Operating Humidity":  "5~90％",
                               "Wiring":  "L out 1 2 3 4, L in, N",
                               "Power Supply":  "AC 110-240V~50/60Hz",
                               "Static Consumption":  "\u003c2.5W",
                               "Maximum Overload":  "Resistive load 500W; Capacitive load 200VA",
                               "Radio Protocol":  "CoSS",
                               "Signal Range (Open Field)":  "200m",
                               "Ways":  "4",
                               "Buttons":  "8"
                           }
    },
    {
        "title":  "SPOT-Universal Remote Controller",
        "url":  "https://iot.ilifesmart.com/product/SPOT/",
        "specifications":  {
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "DC 5V",
                               "Interfaces":  "Micro USB power supply USB output",
                               "Button":  "Configuration button",
                               "Indicator":  "16 million color",
                               "Remote Range":  "360°, 5-10m",
                               "Remote Frequency":  "38KHz",
                               "Features":  "App control, voice control, code library match, code library update, remote control learning",
                               "Model Number":  "WiFi Series: LS136(CoSS); CoSS Series: LS136 / LS152(Japan)",
                               "Power Consumption":  "WiFi Series: ≤1.3W; CoSS Series: ≤1W",
                               "Radio Protocol":  "WiFi Series: Wi-Fi 2.4GHz; CoSS Series: CoSS",
                               "Signal Range（Open Field）":  "WiFi Series: 50m; CoSS Series: 100m",
                               "Dimensions":  "128*128*53mm",
                               "Weight":  "260g",
                               "Casing":  "ABS",
                               "Color":  "Ivory white"
                           }
    },
    {
        "title":  "SPOT Mini",
        "url":  "https://iot.ilifesmart.com/product/SPOT-Mini/",
        "specifications":  {
                               "Model Number":  "LS251WH/LS252WH(Japan)",
                               "Installation":  "Wall mount/plug and play",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "Micro USB",
                               "Button":  "Paring button",
                               "Power Supply":  "DC 5V/2A",
                               "Power Consumption":  "\u003c1W",
                               "Remote Frequency":  "38KHz",
                               "Remote Range":  "Vertical Direction：180°Horizontal Direction：360° Distance: 5-12m",
                               "Dimension":  "φ79.5*25mm",
                               "Casing":  "PC, ABS",
                               "Net Weight":  "70g",
                               "Radio Protocol":  "CoSS",
                               "Signal Range(Open Field)":  "200m"
                           }
    },
    {
        "title":  "Triac Dimmer Switch",
        "url":  "https://iot.ilifesmart.com/product/Triac-Dimmer-Switch/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "200m (open field)",
                               "Color":  "White Frame Black Glass",
                               "Dimension":  "Outside the wall:86*86*28mm, Whole product:86*86*53mm",
                               "Casing":  "Panel: Glass, Top cover: ABS+PC, Base: PC, Knob: Anodized aluminum alloy",
                               "Weight":  "135g",
                               "Installation":  "In-wall concealed with 86 back box",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90%",
                               "Interface":  "L out, L in, N",
                               "Power Supply":  "AC 100-240V～50/60Hz",
                               "Static Consumption":  "\u003c0.6W",
                               "Maximum Overload":  "Resistive load 350W，Capacitive load 200VA"
                           }
    },
    {
        "title":  "Water Leak Sensor",
        "url":  "https://iot.ilifesmart.com/product/Water-Leak-Sensor/",
        "specifications":  {
                               "Radio Protocol":  "CoSS",
                               "Signal Range":  "100m (open field)",
                               "Dimensions":  "50*72*20mm",
                               "Weight":  "31g",
                               "Casing":  "ABS+PC",
                               "Operating Temperature":  "-5~45℃",
                               "Operating Humidity":  "5~90％",
                               "Power Supply":  "1 Battery CR2450, 3V",
                               "Power Consumption":  "Static consumption\u003c30μw, Alarm consumption\u003c100mw",
                               "Battery Life":  "Up to 1 year",
                               "Interface":  "Water sensing probe",
                               "Button":  "Pairing button",
                               "Indicator":  "LED"
                           }
    }
];
