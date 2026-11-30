import { defineTool } from "./tool-factory";

const rawTools: Parameters<typeof defineTool>[] = [
  ["business-days-calculator","Business days calculator","Date & time","date-time","Count weekdays between two dates.","business-days",[["start","Start date","","date"],["end","End date","","date"]]],
  ["date-add-calculator","Date add calculator","Date & time","date-time","Add a number of days to a date.","date-add",[["date","Start date","","date"],["days","Days","30","number"]]],
  ["date-subtract-calculator","Date subtract calculator","Date & time","date-time","Subtract a number of days from a date.","date-sub",[["date","Start date","","date"],["days","Days","30","number"]]],
  ["weeks-between-dates","Weeks between dates calculator","Date & time","date-time","Find the number of weeks between two dates.","weeks-between",[["start","Start date","","date"],["end","End date","","date"]]],
  ["months-between-dates","Months between dates calculator","Date & time","date-time","Estimate the number of calendar months between two dates.","months-between",[["start","Start date","","date"],["end","End date","","date"]]],
  ["age-calculator","Age calculator","Date & time","date-time","Calculate age from a date of birth and a reference date.","age",[["dob","Date of birth","","date"],["asof","As of date","","date"]]],
  ["time-add-calculator","Time add calculator","Date & time","date-time","Add hours and minutes to a starting time.","time-add",[["time","Start time","","time"],["hours","Hours","2","number"],["minutes","Minutes","30","number"]]],
  ["time-subtract-calculator","Time subtract calculator","Date & time","date-time","Subtract hours and minutes from a starting time.","time-sub",[["time","Start time","","time"],["hours","Hours","2","number"],["minutes","Minutes","30","number"]]],
  ["unix-timestamp-calculator","Unix timestamp calculator","Date & time","date-time","Convert a date and time into a Unix timestamp.","unix",[["date","Date and time","","datetime-local"]]],
  ["days-until-calculator","Days until calculator","Date & time","date-time","Count the days from today to a target date.","days-until",[["date","Target date","","date"]]],
  ["temperature-converter","Temperature converter","Converters","converters","Convert between Celsius, Fahrenheit, and Kelvin.","temperature",[["value","Temperature","20","number"],["from","From","Celsius","select"],["to","To","Fahrenheit","select"]]],
  ["speed-converter","Speed converter","Converters","converters","Convert common speed units.","speed",[["value","Speed","100","number"],["from","From","km/h","select"],["to","To","mph","select"]]],
  ["area-converter","Area converter","Converters","converters","Convert common area units.","area-convert",[["value","Area","100","number"],["from","From","square metres","select"],["to","To","square feet","select"]]],
  ["energy-converter","Energy converter","Converters","converters","Convert common energy units.","energy",[["value","Energy","100","number"],["from","From","kilojoules","select"],["to","To","calories","select"]]],
  ["power-converter","Power converter","Converters","converters","Convert watts, kilowatts, horsepower, and more.","power-convert",[["value","Power","1000","number"],["from","From","watts","select"],["to","To","kilowatts","select"]]],
  ["pressure-converter","Pressure converter","Converters","converters","Convert common pressure units.","pressure",[["value","Pressure","1","number"],["from","From","bar","select"],["to","To","psi","select"]]],
  ["data-storage-converter","Data storage converter","Converters","converters","Convert bytes, kilobytes, megabytes, gigabytes, and terabytes.","data-storage",[["value","Value","1","number"],["from","From","GB","select"],["to","To","MB","select"]]],
  ["data-transfer-converter","Data transfer converter","Converters","converters","Convert common data transfer rates.","data-rate",[["value","Rate","100","number"],["from","From","Mbps","select"],["to","To","MB/s","select"]]],
  ["cooking-unit-converter","Cooking unit converter","Converters","converters","Convert common cooking volume measurements.","cooking",[["value","Value","1","number"],["from","From","cups","select"],["to","To","tablespoons","select"]]],
  ["time-unit-converter","Time unit converter","Converters","converters","Convert seconds, minutes, hours, days, and weeks.","time-units",[["value","Value","2","number"],["from","From","hours","select"],["to","To","minutes","select"]]],
  ["frequency-converter","Frequency converter","Converters","converters","Convert frequency between hertz, kilohertz, and megahertz.","frequency",[["value","Frequency","1000","number"],["from","From","Hz","select"],["to","To","kHz","select"]]],
  ["angle-converter","Angle converter","Converters","converters","Convert degrees, radians, and gradians.","angle",[["value","Angle","180","number"],["from","From","degrees","select"],["to","To","radians","select"]]],
  ["force-converter","Force converter","Converters","converters","Convert newtons, kilonewtons, and pound-force.","force",[["value","Force","100","number"],["from","From","N","select"],["to","To","kN","select"]]],
  ["torque-converter","Torque converter","Converters","converters","Convert common torque units.","torque",[["value","Torque","100","number"],["from","From","N·m","select"],["to","To","lb·ft","select"]]],
  ["pace-converter","Pace converter","Converters","converters","Convert running pace between min/km and min/mile.","pace",[["value","Pace (minutes per unit)","5","number"],["from","From","min/km","select"],["to","To","min/mile","select"]]]
];

export const tools = rawTools.map(x => defineTool(...x));
