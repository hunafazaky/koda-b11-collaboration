import {cartItems} from "../data/items.js";

const userAnswer = (question, rl) =>{
    return new Promise(resolve => {
        rl.question(question,(answer) => {
            resolve(answer);
        });
    })

}

const addToCart = (obj,quantity)=>{
    const exist = cartItems.find((item => item.name === obj.name))
    if(exist){
        exist.quantity += quantity
    }else {
        cartItems.push({...obj,quantity})
    }
    
}


//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection= async(data, rl)=>{
    let show = true
    let open = true
    let str = 0
    let stp = 10
    
    while(show){
        const newData = {}  
        data.forEach((item, index) => {
          newData[index + 1] = Object.keys(item)
        })
        console.table(newData)
        console.log(`[Info: Menampilkan ${str + 1}-${Math.min(stp, data.length)} dari ${data.length} item]`);
            let answer = (await userAnswer("Pilih menu pilihan anda : ", rl)).trim().toLowerCase()
    
            if(answer == "keluar"){
                open = false
            }else if(answer=== "next" || answer === ">"){
                if(stp<data.item.length){
                    console.clear()
                    str += 10
                    stp += 10
                }
            }else if(answer === "prev" || answer === "<"){
                if(str>=10){
                    console.clear()
                    str-=10
                    stp-=10
                }
            }else{
                const itemSelect = data[Number(answer)-1]
                if(itemSelect){
                    const quan = parseInt(await userAnswer("Masukan jumlah item : ", rl))
                    if(quan>0){
                        addToCart(itemSelect, quan)
                        console.log("Berhasil ditambahkan ke Keranjang")
                        const cont = (await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ", rl)).trim().toLowerCase()
                        if(cont === "tidak"|| cont === 't'){
                            open = false
                        }
                    }else{
                        console.log("Jumlah tidak valid")
                    }
                }else{
                    console.log("Pilihan tidak ada!!")
                }
            }
            console.clear()
            
    }
    return cartItems;
}

export {menuSelection}
