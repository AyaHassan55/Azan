

let cities = [
    {
        arabicName:"مكة المكرمة",
        name:"Makkah al Mukarramah"
    },
    {
        arabicName:"جازان",
        name:"Jazan"
    },
    {
        arabicName:"الرياض",
        name:"Ar Riyad"
    }

]

// Fill select options
let options = "";
for (let city of cities) {
    options += `<option >${city.arabicName}</option>`;
}
document.getElementById('city-select').innerHTML = options;

// Handle selection
document.getElementById("city-select").addEventListener('change', function() {
    // console.log(this.value);
    document.getElementById("city").innerHTML = this.value
    let cityName='';
    for(let city of cities){
        if(city.arabicName == this.value){
            cityName=city.name
        }
        getPrayersTiming(cityName)
    }

    
});
function getPrayersTiming(cityName){
let params = {
    country:'SA',
    city : cityName
}
axios.get('https://api.aladhan.com/v1/calendarByCity',{
    params:params
})
.then(function(response){
    
    let res = response.data.data;
    let todayIndex = new Date().getDate() - 1;  

    let todayData = res[todayIndex];
    let timing = todayData.timings;

    document.getElementById("fajr-time").innerHTML = `الفجر: ${timing.Fajr.split(" ")[0]}`;
    document.getElementById("Sunrise").innerHTML = `الشروق: ${timing.Sunrise.split(" ")[0]}`
    document.getElementById("Dhuhr").innerHTML = `الظهر: ${timing.Dhuhr.split(" ")[0]}`
    document.getElementById("Asr").innerHTML = `العصر: ${timing.Asr.split(" ")[0]}`
    document.getElementById("Maghrib").innerHTML = `المغرب: ${timing.Maghrib.split(" ")[0]}`
    document.getElementById("Isha").innerHTML = `العشاء: ${timing.Isha.split(" ")[0]}`
    
    const readableDate=  todayData.date.readable
    const weekDay= todayData.date.hijri.weekday.ar

    const date = weekDay +" "+ readableDate
    document.getElementById("date-info").innerHTML =date
})

.catch(function(err){
    console.log(`the error is ${err}`)
})
}
getPrayersTiming('Makkah al Mukarramah')

