//sum of digits and reverse of a number

num=12345;
let sum=0;
let rev=0;
while(num>0){
    let d = num%10;
    sum+=d;
    rev = rev*10 + d;
    num=Math.floor(num/10);
}
console.log(sum);
console.log(rev);