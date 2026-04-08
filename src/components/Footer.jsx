import React from 'react'
import styles from "./styles/Footer.module.css"
const Footer = () => {
  const data=[
    {
        img:"https://www.mann-ivanov-ferber.ru/promo/presents/img/books/new/good-big.png",
        h3:"599сом",
        h2:"Good to creat",
        text:"Давид",
       about:"https://www.litres.ru/book/dzhim-kollinz/ot-horoshego-k-velikomu-pochemu-odni-kompanii-sovershaut-pro-23134201/chitat-onlayn/"
    },
    {
         img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmlrTkYa7SE4OsEDH-iJ0l_KAQIaP1BGC_Kg&s",
        h3:"509сом",
        h2:"БУДЬ лушей версией себя",
        text:"Уинстон Черчилль",
       about:"https://www.litres.ru/book/den-valdshmidt/bud-luchshey-versiey-sebya-kak-obychnye-ludi-stanovyatsya-v-8904006/chitat-onlayn/",
    },{
        img:"https://www.mann-ivanov-ferber.ru/promo/presents/img/books/new/osoznannost-big.png",
        h3:"Нет в продаже",
        h2:"Осознанность",
        text:"Ольга Ларина",
        about:"https://www.litres.ru/book/mark-uilyams/osoznannost-kak-obresti-garmoniu-v-nashem-bezumnom-mire-7265037/"
       
    },{
        img:"https://www.mann-ivanov-ferber.ru/promo/presents/img/books/new/rework2-big.png",
        h3:"599сом",
        h2:"Rework",
        text:"Джейсон Фрайд",
       about:"https://www.litres.ru/book/dzheyson-frayd/rework-biznes-bez-predrassudkov-432112/"
    }
  ]

    return (
    <div className={styles.div1}>
{data.map((data, index)=>(
    <div key={index}>
        <img className={styles.img} src={data.img} alt={data.text}/>
        <h3 className={styles.h3}>{data.h3}</h3>
        <h2>{data.h2}</h2>
        <p className={styles.p}>{data.text}</p>
        <a className={styles.a} href={data.about}>подробнее</a>
    </div>
  
))}
    </div>




  )
}

export default Footer