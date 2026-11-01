document.addEventListener('DOMContentLoaded', () => {
    // Ваш код выполнится после загрузки HTML
        let inpt = 'ru';
        let result;
    
        let zapros = 'https://api.2ip.io/?token=wdzdzx9tobbwd25k&lang='+inpt;
        console.log(zapros);
        fetch(zapros)
        .then(response => response.json())
        .then(data => {
            result = data;
            let massiv ={
                "city" : result.country,
                "region" : result.timezone,
                "domen" : result.code.toLowerCase(),
            }
            console.log(massiv);
            let flag = "https://flagcdn.com/224x168/";
            document.getElementById('flags').src = flag+massiv['domen']+".png";
            
            document.getElementById('name').textContent = massiv.city;
            document.getElementById('info').textContent = 'Расположение: '+massiv.region+' Домен:'+massiv.domen;
        });
        

     

});
