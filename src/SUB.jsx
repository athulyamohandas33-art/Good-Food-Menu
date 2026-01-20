import React, { useState, useEffect } from 'react'
import './sub.css'


function SUB() {
    const [array, setarray] = useState([])

    const [search, setsearch] = useState('')

    const fetchmenu = async () => {
        const result = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=c`)
        const response = await result.json()
        setarray(response.meals)
        // console.log(response)
    }
    useEffect(() => {
        fetchmenu()
    }, [])
    // console.log(array)
    // console.log(newarray)


    const fli = array.filter((i) => i.strCategory.toLowerCase().includes(search.toLowerCase()))


    return (
        <>

            <div className="sub-section">
                <h2 id='menu'>Popular Menus</h2>
                <div className="search-box">
                    <input
                        type="text" placeholder="Search here the category" onChange={(e) => setsearch(e.target.value)} value={search} />
                    {/* <button type="submit">Search</button> */}
                </div>
                <div className='cards'>
                    {fli.slice(0, 12).map((i) => (
                        <>
                            <div className='card'>
                                <img src={i.strMealThumb} height={100} />
                                <h3>{i.strArea}</h3>
                                <h4>{i.strCategory}</h4>
                                <h5>{i.strTags}</h5>
                            </div>
                        </>
                    ))
                    }
                </div>

            </div>




            <div className="footer-bottom" id='contact'>
                <h3>Contact Us</h3>
                <p>📍 Kerala, India</p>
                <p>📞 +91 99999 99999 </p>
                <p>✉️ goodfood@gmail.com</p>
                <p>© 2026 GOOD food MENU | All Rights Reserved</p>
            </div>

        </>
    )
}


export default SUB
