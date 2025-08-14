/**
 * Problem-03 : FIFA Best Team Award 
⚠️ Function Name Must be bestTeam()
ফুটবল খেলার মাঠে শুধু গোল নয়, ফাউল, হলুদ কার্ড, লাল কার্ডও খুব গুরুত্বপূর্ণ! 
দুইটি দল খেলেছে—তারা কে কত ফাউল করেছে, কয়টা হলুদ কার্ড ও লাল কার্ড পেয়েছে তা দেখে বিচারক ঠিক করবে কে বেশি ফেয়ার প্লে করেছে। তোমার কাজ হচ্ছে একটি ফাংশন বানানো, যার নাম হবে bestTeam(). এই ফাংশনটি দুইটি দলের খেলার রিপোর্ট (object আকারে) ইনপুট হিসেবে নেবে আর রিটার্ন করবে সেই দলের নাম যে সবচেয়ে কম নিয়ম ভেঙেছে অর্থাৎ বেশি ফেয়ার ছিল।  
👉 যেই দলের  foul + redCard + yellowCard এর পরিমান  কম → সেই দল বেশি ফেয়ার

📥 Input:
ফাংশনটি ২টা object ইনপুট নেবে। প্রতিটা object-এ নিচের ৪টি property থাকবে:
name: দলের নাম (string)
foul: কতবার ফাউল হয়েছে (number)
cardY: হলুদ কার্ড সংখ্যা (number)
cardR: লাল কার্ড সংখ্যা (number)


🚀 Output:
যেই দলের (foul + cardY + cardR ) কম → সে দলের name property এর ভ্যালু  return করবে
দুই দলের (foul + cardY + cardR ) সমান হলে → return করবে "Tie"

Note: তোমাকে অবশ্যই output টা রিটার্ন করতে হবে।  console.log করলে কোন মার্ক পাবেনা


🚩Challenge:  যদি ইনপুট গুলো  Object না হয়  তাহলে  "Invalid"  স্ট্রিং  রিটার্ন করবে। 


 */

function  bestTeam( player1, player2 ) {
    if(typeof player1 !== 'object' || typeof player2 !== 'object'){
        return 'Invalid';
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

    if(totalUpdatePlayer1 > totalUpdatePlayer2){
        return player2.name;
    }else if(totalUpdatePlayer2 > totalUpdatePlayer1){
        return player1.name;
    }else{
        return 'Tie';
    }
    
}


const player1 = { name: "Germany", foul: 10, cardY: 1, cardR: 1 };
const player2 = "France";
console.log(bestTeam(player1, player2));