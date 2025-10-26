let sub1=parseInt(prompt("enter sub1 marks:"));
let sub2=parseInt(prompt("enter sub2 marks:"));
let sub3=parseInt(prompt("enter sub3 marks:"));
let failedsub=0;
let avg=(sub1+sub2+sub3)/3;
let result;
let remark;
if (sub1 < 35) {
  failedsub = failedsub + 1;
}
if (sub2 < 35) {
  failedsub = failedsub + 1;
}
if (sub3 < 35) {
  failedsub = failedsub + 1;
}
if (sub1 > 35 && sub2 > 35 && sub3 > 35) {
  result = "Passed";
} 
else if (failedsub === 1) {
  result = "Supplementary";
} 
else if (failedsub > 1) {
  result = "Failed";
}
if (result === "Passed") {
  if (avg >= 75) {
    remark = "Excellent performance";
  } else if (avg >= 60) {
    remark = "Good performance";
  } else if (avg >= 45) {
    remark = "Satisfactory performance";
  } else {
    remark = "Needs improvement";
  }
} 
else if (result === "Supplementary") {
  remark = "Work harder to clear the subject";
} 
else if (result === "Failed") {
  remark = "Poor performance — needs major improvement";
}


