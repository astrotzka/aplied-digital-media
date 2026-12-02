alert("test");
let studentName = "Terry baby";

let exam1 = 76;
let exam2 = 81;
let exam3 = 71;

let total = exam1 + exam2 + exam3;

let avg = total/3;

let grade = "fail";
let message = "you didnt pass, skill issue";

if(avg >= 70){
    grade = "distinction";
    message =  `great work ${studentName} you achieved ${grade}`
}else if(avg >= 60){
    grade = "merit";
    message =  `great work ${studentName} you achieved ${grade}`
}else if(grade >= 40){
    grade = "pass"
    message =  `great work ${studentName} you achieved ${grade}`
}

let report = `
<h1>Student report</h1>
<table border ="1">
    <tr>
        <th>Exam</th><th>Mark</th>
    </tr>
    <tr>
        <td>Exam 1</td><td>${exam1}</td>
    </tr>
    <tr>
        <td>Exam 1</td><td>${exam2}</td>
    </tr>
    <tr>
        <td>Exam 1</td><td>${exam3}</td>
    </tr>
</table>
<p><b>Average:</b> ${avg.toFixed(2)}</p>
<p><b>Grade:</b> ${grade}</p>
<p><b>Feedback:</b> ${message}</p>
`
document.getElementById("report").innerHTML = report;