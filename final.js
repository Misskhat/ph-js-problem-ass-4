function totalFine(fare) {
    if (typeof fare !== "number" || fare < 0 || fare === 0) {
        return "Invalid";
    } else {
        const surCharge = (fare * 20) / 100;
        const serviceCharge = 30;
        return (totalAmount = fare + surCharge + serviceCharge);
    }
}

function onlyCharacter(str) {
    if (typeof str !== "string") {
        return "Invalid";
    }
    let newString = [];
    for (const st of str) {
        if (st === " ") {
            continue;
        }
        newString.push(st);
    }
    return newString.join("").toUpperCase();
}

function bestTeam(player1, player2) {
    if (typeof player1 !== "object" || typeof player2 !== "object") {
        return "Invalid";
    }

    //player 1 information
    const player1Foul = player1.foul;
    const player1RedCard = player1.cardR;
    const player1YellowCard = player1.cardY;
    const totalUpdatePlayer1 = player1Foul + player1RedCard + player1YellowCard;

    //player 2 information
    const player2Foul = player2.foul;
    const player2RedCard = player2.cardR;
    const player2YellowCard = player2.cardY;
    const totalUpdatePlayer2 = player2Foul + player2RedCard + player2YellowCard;

    if (totalUpdatePlayer1 > totalUpdatePlayer2) {
        return player2.name;
    } else if (totalUpdatePlayer2 > totalUpdatePlayer1) {
        return player1.name;
    } else {
        return "Tie";
    }
}

function isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    const arr1Length = arr1.length;
    const arr2Length = arr2.length;

    const newArray = [];
    for (const arr of arr1) {
        if (arr2.includes(arr)) {
            newArray.push(true);
        } else {
            newArray.push(false);
        }
    }
    if (arr1Length !== arr2Length || newArray.includes(false)) {
        return false;
    } else {
        return true;
    }
}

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
