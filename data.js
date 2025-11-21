const products = [
    { 
        id: 1, 
        name: "Jujutsu Kaisen", 
        description: "เรื่องราวของอิตาโดริ ยูจิ กับสุคุนะ.", 
        price: 180, 
        image: "https://beyondgodlike.net/pic/upload/2021/06/1623312428.jpg" 
    },
    { 
        id: 2, 
        name: "Chainsaw Man", 
        description: "เด็นจิ กับชีวิตที่ต้องแลกด้วยการเป็นมนุษย์เลื่อยยนต์.", 
        price: 195, 
        image: "https://media.online-station.net/images/2025/06/c4132421e807a759282dcf85444711af.jpg" 
    },
    { 
        id: 3, 
        name: "Spy x Family", 
        description: "ครอบครัวฟอร์เจอร์สุดป่วนกับภารกิจพิทักษ์โลก.", 
        price: 175, 
        image: "https://du.lnwfile.com/_webp_max_images/1024/1024/1w/v4/im.webp" 
    },
    { 
        id: 4, 
        name: "Attack on Titan", 
        description: "การต่อสู้ของมนุษย์กับไททันผู้หิวกระหายอิสรภาพ.", 
        price: 220, 
        image: "https://i5.walmartimages.com/seo/Attack-On-Titan-Japanese-Anime-Poster-Print-Key-Art-Regular-24-X-36_e74beab2-37a6-44a4-ac5c-b6f3d222bc35.968a847bd29fb37646da893eb1142793.jpeg" 
    },
    { 
        id: 5, 
        name: "My Hero Academia", 
        description: "เดกุ กับการเป็นฮีโร่อันดับหนึ่งในโลกของอัตลักษณ์.", 
        price: 185, 
        image: "https://du.lnwfile.com/_webp_max_images/600/600/jg/zc/1j.webp" 
    },
    { 
        id: 6, 
        name: "Demon Slayer", 
        description: "ทันจิโร่ กับการผจญภัยเพื่อช่วยน้องสาวให้กลับมาเป็นมนุษย์.", 
        price: 190, 
        image: "https://lh3.googleusercontent.com/T5wRaYd8r45DDG_Y5ZvbV9N0g92wuRRuLJ1SzWn8khwUWJxaaafJwHXdk9WfUlIYatxtvfBV8GvZ1X6dty2MP1_w8PQF38gsQg=w260" 
    },
    { 
        id: 7, 
        name: "One Piece", 
        description: "การผจญภัยของกลุ่มโจรสลัดหมวกฟางเพื่อตามหาสมบัติ.", 
        price: 200, 
        image: "https://storage.naiin.com/system/application/bookstore/resource/product/202110/534954/6000052700_front_XXL.jpg?imgname=One-Piece-%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B8%9E%E0%B8%B5%E0%B8%8B-%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%A1-100" 
    },
    { 
        id: 8, 
        name: "Tokyo Revengers", 
        description: "ทาเคมิจิ ย้อนเวลาไปแก้ไขอดีตอันเลวร้าย.", 
        price: 170, 
        image: "https://cdn-ookbee.okbcdn.net/Books/VIBULKIJCOMIC/2022/20220118114930135832/Thumbnails/Cover.jpg" 
    },
    { 
        id: 9, 
        name: "Blue Lock", 
        description: "การแข่งขันเพื่อเฟ้นหาสุดยอดกองหน้าของญี่ปุ่น.", 
        price: 190, 
        image: "https://di.lnwfile.com/_/di/_raw/s8/81/7o.jpg" 
    },
    { 
        id: 10, 
        name: "Frieren: Beyond Journey's End", 
        description: "เอลฟ์ผู้เป็นอมตะกับการเดินทางเพื่อทำความเข้าใจมนุษย์.", 
        price: 210, 
        image: "https://a.storyblok.com/f/178900/1280x1809/68550494ec/frieren-beyond-journey-s-end-key-visual.jpg/m/filters:quality(95)format(webp)" 
    },
    { 
        id: 11, 
        name: "Kaiju No. 8", 
        description: "ชายที่กลายเป็นไคจูหมายเลข 8 ต่อสู้เพื่อปกป้องโลก.", 
        price: 180, 
        image: "https://storage.naiin.com/system/application/bookstore/resource/product/202104/525234/1000240709_front_XXL.jpg?imgname=KAIJYU-No.-8-%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%A1-1" 
    },
    { 
        id: 12, 
        name: "Dandadan", 
        description: "เรื่องราวเหนือธรรมชาติของเด็กสองคนที่ต้องผจญกับวิญญาณและมนุษย์ต่างดาว.", 
        price: 175, 
        image: "https://du.lnwfile.com/_webp_max_images/600/600/vd/jn/pn.webp" 
    },
    { 
        id: 13, 
        name: "Oshi no Ko", 
        description: "หมอที่เกิดใหม่เป็นลูกของไอดอลที่ตัวเองชื่นชอบ.", 
        price: 195, 
        image: "https://i5.walmartimages.com/seo/Oshi-No-Ko-Vol-2-Paperback_b3f4ac8f-eb35-4c1f-a739-bb647887d7be.12cc194cd27b14268f1368b09b55915f.jpeg" 
    },
    { 
        id: 14, 
        name: "Mashle: Magic and Muscles", 
        description: "ในโลกเวทมนตร์ มีเพียงกล้ามเนื้อเท่านั้นที่แก้ปัญหาได้.", 
        price: 185, 
        image: "https://storage.naiin.com/system/application/bookstore/resource/product/202104/525359/1000240766_front_XXL.jpg?imgname=MASHLE-%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B9%82%E0%B8%A5%E0%B8%81%E0%B9%80%E0%B8%A7%E0%B8%97%E0%B8%A1%E0%B8%99%E0%B8%95%E0%B8%A3%E0%B9%8C%E0%B8%84%E0%B8%99%E0%B8%9E%E0%B8%A5%E0%B8%B1%E0%B8%87%E0%B8%81%E0%B8%A5%E0%B9%89%E0%B8%B2%E0%B8%A1-%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%A1-1" 
    },
    { 
        id: 15, 
        name: "The Apothecary Diaries", 
        description: "หญิงสาวผู้เฉลียวฉลาดกับการคลี่คลายปริศนาในวังหลัง.", 
        price: 205, 
        image: "https://api.chulabook.com/images/pid-174953.jpg" 
    },
    { 
        id: 16, 
        name: "Undead Unluck", 
        description: "อันเดดผู้ต้องการตาย กับอันลัคผู้โชคร้ายที่สุดในโลก.", 
        price: 170, 
        image: "https://du.lnwfile.com/_webp_max_images/600/600/2g/dh/6e.webp" 
    },
    { 
        id: 17, 
        name: "Kingdom", 
        description: "การต่อสู้เพื่อรวมแผ่นดินจีนในยุคสงคราม.", 
        price: 215, 
        image: "https://du.lnwfile.com/_webp_max_images/600/600/mf/9a/nw.webp" 
    },
    { 
        id: 18, 
        name: "Vinland Saga", 
        description: "มหากาพย์การล้างแค้นของทอร์ฟินน์ในยุคไวกิ้ง.", 
        price: 200, 
        image: "https://du.lnwfile.com/_webp_max_images/600/600/l6/dj/ge.webp" 
    },
    { 
        id: 19, 
        name: "Dr. Stone", 
        description: "เซ็นคู นักวิทยาศาสตร์กับการสร้างอารยธรรมขึ้นมาใหม่.", 
        price: 190, 
        image: "https://du.lnwfile.com/_webp_max_images/600/600/mt/b2/oh.webp" 
    },
    { 
        id: 20, 
        name: "Solo Leveling", 
        description: "จินอู นักล่าที่อ่อนแอที่สุดกับการพัฒนาตัวเองสู่ความแข็งแกร่ง.", 
        price: 195, 
        image: "https://du.lnwfile.com/_webp_resize_images/300/400/r7/i5/8f.webp" 
    },
];

export default products;