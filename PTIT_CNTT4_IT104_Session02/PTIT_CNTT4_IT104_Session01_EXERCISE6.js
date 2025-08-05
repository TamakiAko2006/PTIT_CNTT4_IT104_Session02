function checkEndString(strLong, strShort) {
  return strLong.endsWith(strShort);
}

checkEndString("Hello, Worl!", "World");
checkEndString("hi there!", "there!");