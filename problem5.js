/**
 * Problem-05: Exam Result Report Generator
⚠️ Function Name Must be resultReport()
তোমাকে  resultReport()  নামে একটা ফাংশন বানাতে হবে , যেটা একটি নাম্বারের Array ইনপুট হিসেবে নেবে (যেখানে একজন student এর  মার্কসগুলো থাকবে) এবং রিটার্ন করবে একটি object, যেখানে থাকবে ৩ টি প্রোপার্টি —
finalScore :  পরীক্ষার গড় নম্বর  |  pass: মোট কয়টি বিষয় পাস করেছে  |  fail: কয়টি বিষয় ফেল করেছে
মনে রাখতে হবেঃ  
👉 প্রতিটি সাবজেক্টে পাশ মার্ক হলো  40 
👉 finalScore কখনো দশমিক হবেনা। এটাকে rounded করে  পুর্ন সংখ্যায় রুপান্তর করতে হবে।    

📥 Input:
Function টি একটি array ইনপুট নেবে, যেটিতে থাকবে প্রতিটি পরীক্ষায় প্রাপ্ত number




🚀 Output:
Output হবে একটি object , যার ভেতরে 3 টা প্রোপার্টি থাকবে। 

finalScore : শিক্ষার্থীর গড় নম্বর  ( rounded )  
pass: মোট কয়টি বিষয় পাস করেছে
fail: আর কয়টি বিষয় ফেল করেছে
Note: তোমাকে অবশ্যই output টা রিটার্ন করতে হবে।  console.log করলে কোন মার্ক পাবেনা



🚩Challenge:  
ইনপুট  যদি Array না হয়  তাহলে   "Invalid" return করবে।  


 */

function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }

    const marksLength = marks.length;
    const student = {finalScore: 0, pass: 0, fail: 0};

    if (marksLength === 0) {
        return student;
    }

    let marksSum = 0;
    let failSubject = 0;
    let passSubject = 0;
    for (const mark of marks) {
        marksSum += mark;
        if (mark < 40) {
            failSubject++;
        } else {
            passSubject++;
        }
    }
    const marksAvr = Math.round(marksSum / marksLength);
    student.finalScore = marksAvr;
    student.pass = passSubject;
    student.fail = failSubject;
    return student;
}

const marks = resultReport(100);
console.log(marks);
