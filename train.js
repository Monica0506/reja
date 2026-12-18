//TASK-K

// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1


function countVowels(a){
    let count= 0;
    if(typeof a === "string"){
       for(let i=0 ; i<a.length; i++ ){  if ("aeiou".includes(a[i])) {
            count++;}
    
}}
return count }



console.log(countVowels("string"))





// Yagona string argumentga ega findDoublers nomli function tuzing
// Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
// true yokida false natija qaytarsin.

// MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!


// function findDoublers(a) {
//     for (let i = 0; i < a.length; i++) {
//         for (let j = i + 1; j < a.length; j++) {
//             if (a[i] === a[j]) {
//                 return true;
//             }
//         }
//     }
//     return false;
// }

// console.log(findDoublers("hello")); 
// console.log(findDoublers("cat"));  
// console.log(findDoublers("apple"));












//task D
//Shunday function tuzing, u 2ta string parametr ega bolsin
// , hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

//MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
//  function checkContent(a, b) {
//   if (a.length !== b.length) {
//     return false;
//   }

//   for (let i = 0; i < a.length; i++) {
//     if (b.includes(a[i])) {
//       return true;
//     }
//   }

//   return false;
// }

// console.log(checkContent("mit", "itm")); 



//MITASK-C 

//Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
//MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!




//Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin,
//   qoldiq, ?
// sotish -
//  qabul +
// . Har bir method ishga tushgan vaqt ham log qilinsin.
//MASALAN: const shop = new Shop(4, 5, 2)
//  shop.qoldiq() return
// hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & 
// shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!=> vaqtni returnnnnnnn


// class Shop{
//   constructor(cola, non, shashlik){
//     this.cola=cola;
//     this.shashlik=shashlik;
//     this.non=non;
//   }
//    qabul(products, amount){
//     this[products] +=amount

//    }
//    sotish(products, amount){
//     this[products]-=amount
//    }


// qoldiq(){
//   let time=  new Date().toLocaleTimeString("en-GB");
//   return` hozir ${time}da  ${this.non} ta non, ${this.shashlik} six shashlik va ${this.cola} ta cola mavjud`
// }

// }


// const shop=new Shop(4, 5, 3)
// console.log(shop.qoldiq())

// shop.sotish("non", 2);
// shop.qabul("cola", 5);

// console.log(shop.qoldiq());





//task B
// Shunday function tuzing, u 1ta string parametrga ega bolsin,
//  hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// function countDigits(word){
  
//     let count=0;
//    for(let number = 0; number < word.length; number++) {
//      if (word[number] >="0" && word[number] <= "9") {
//          count++ } }
//         return count}

// smth=countDigits("ad2a54y79wet0sfgb9")

// console.log(smth)











//Masalani izohi
// A-TASK: 

// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// function countLetter(letter, word) {
//     let count = 0
//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++ } }
//   return count
// }


// const print=countLetter("e", "engineer")
// console.log(print); 


//============================================================


// console.log("jack Ma maslahatlari")
// const list=[
//     "yaxshi talaba boling", //0-20
//     "togri boshliq tanlang va koproq xato qiling", //20-39
//      "ozingizning ishingizni boshlang", //30-40
//     'siz kuchli bolgan narsalarni qiling' ,//40-50
//      'yoshlarga invistitsiya kiriting',//50-60
//       'endi dam oling, foydasi yoq'//60

// ];

// function maslahatbering(a, callback){
//     if(typeof a !=='number') callback('insert NUMBER' , null)
//      else if(a<=20) callback(null, list[0])
//     else if(a>20 && a<=30) callback(null, list[1])
//       else if(a>30 && a<=40) callback(null, list[2])
//      else if(a>40 && a<=50) callback(null, list[3])
//      else if(a>50 && a<=60) callback(null, list[4])
//   else{callback(null, list[5])}
//     }
    // maslahatbering(25, (err, data)=>{
    //     if(err) console.log('ERROR:',err)
    //         console.log('javob',data)
    // })

    //     maslahatbering('ffff', (err, data)=>{
    //     if(err) console.log('ERROR:',err)
    //         console.log('javob',data)
    // })
    // console.log('passed here 0')
    //        maslahatbering(223, (err, data)=>{
    //     if(err) console.log('ERROR:',err)
    //         console.log('javob',data)
    // })
    //     console.log('passed here 1')


//         function maslahatbering(a, callback){
//     if(typeof a !=='number') callback('insert NUMBER' , null)
//      else if(a<=20) callback(null, list[0])
//     else if(a>20 && a<=30) callback(null, list[1])
//       else if(a>30 && a<=40) callback(null, list[2])
//      else if(a>40 && a<=50) callback(null, list[3])
//      else if(a>50 && a<=60) callback(null, list[4])
//   else{
//    setTimeout(function(){
//     callback(null, list[5])

//    },5000)
// }
//     }
//     console.log("passed here 0")
//      maslahatbering(67, (err, data)=>{
//         if(err) console.log('ERROR:',err)
//          else{   console.log('javob',data)}
//     })
//     console.log('passed here')


/////////////////////////////////////////////////

// console.log("jack Ma maslahatlari")
// const list=[
//     "yaxshi talaba boling", //0-20
//     "togri boshliq tanlang va koproq xato qiling", //20-39
//      "ozingizning ishingizni boshlang", //30-40
//     'siz kuchli bolgan narsalarni qiling' ,//40-50
//      'yoshlarga invistitsiya kiriting',//50-60
//       'endi dam oling, foydasi yoq'//60

// ];
// async function maslahatbering(a){
//     if(typeof a !=='number') throw new Error('insert a num');
//       else if(a<=20) return(null, list[0])
//     else if(a>20 && a<=30) return list[1]
//       else if(a>30 && a<=40) return list[2]
//      else if(a>40 && a<=50) return list[3]
//      else if(a>50 && a<=60) return list[4]
//   else{ return list[5]}}
   

  //then/catch
//   console.log('passed here o')
//   maslahatbering(25).then(data =>{
//     console.log('javob',data)
//   }).catch(err =>{
//      console.log('error', err)
//   })
//   console.log('passed here 1')

  //async functionlar sync lar ishga tushgandan ken ishlaydi

  //async/wait
//   async function run(){
//     let javob = await maslahatbering(20)
//     console.log(javob)
//     javob=await maslahatbering(387)
//     console.log(javob)
//         javob=await maslahatbering(41)
//     console.log(javob)

//   }
// run()

//promise funciton
// async function maslahatbering(a){
//     if(typeof a !=='number') throw new Error('insert a num');
//       else if(a<=20) return(null, list[0])
//     else if(a>20 && a<=30) return list[1]
//       else if(a>30 && a<=40) return list[2]
//      else if(a>40 && a<=50) return list[3]
//      else if(a>50 && a<=60) return list[4]
//   else{ return new Promise((resolve, reject)=>{
//     setTimeout(() => {
// resolve(list[5])        
//     }, 5000);
//   }) 
//     }}


//       async function run(){
//     let javob = await maslahatbering(20)
//     console.log(javob)
//     javob=await maslahatbering(387)
//     console.log(javob)
//         javob=await maslahatbering(41)
//     console.log(javob)

//   }
// run()


//callbackda setinterval

// function maslahatbering(a, callback){
//     if(typeof a !=='number') callback('insert NUMBER' , null)
//      else if(a<=20) callback(null, list[0])
//     else if(a>20 && a<=30) callback(null, list[1])
//       else if(a>30 && a<=40) callback(null, list[2])
//      else if(a>40 && a<=50) callback(null, list[3])
//      else if(a>50 && a<=60) callback(null, list[4])
//   else{setInterval(function(){
// callback(null, list[5])}, 1000)}
//     }
//     maslahatbering(667, (err, data)=>{
//         if(err) console.log('ERROR:',err)
//             console.log('javob',data)
//     })