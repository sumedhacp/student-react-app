import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewStudent = () => {

    const [data, changeData] = useState(

        [
            { "name": "Sumedha", "avatar": "https://img.magnific.com/premium-vector/profile-icon-stock-vector-illustration_564384-1659.jpg?semt=ais_hybrid&w=740&q=80", "class": "5th", "admno": "ADM001" },
            { "name": "Ananya", "avatar": "https://img.magnific.com/premium-vector/profile-icon-stock-vector-illustration_564384-1659.jpg?semt=ais_hybrid&w=740&q=80", "class": "8th", "admno": "ADM002" },
            { "name": "Rahul", "avatar": "https://img.magnific.com/premium-vector/profile-icon-stock-vector-illustration_564384-1659.jpg?semt=ais_hybrid&w=740&q=80", "class": "10th", "admno": "ADM003" },
            { "name": "Diya", "avatar": "https://img.magnific.com/premium-vector/profile-icon-stock-vector-illustration_564384-1659.jpg?semt=ais_hybrid&w=740&q=80", "class": "12th", "admno": "ADM004" },
            { "name": "Adithya", "avatar": "https://img.magnific.com/premium-vector/profile-icon-stock-vector-illustration_564384-1659.jpg?semt=ais_hybrid&w=740&q=80", "class": "12th", "admno": "ADM005" },
        ]

    )

    return (
        <div>
            <NavigationBar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <div className="row g-3">
                            {data.map(
                                (value, index) => {
                                    return (
                                        <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">

                                            <div className="card">
                                                <img src={value.avatar} className="card-img-top" alt="..." />
                                                <div className="card-body">
                                                    <h5 className="card-title">Details: </h5>
                                                    <b>Name: </b><p className="card-text">{value.name}</p>
                                                    <b>Admission Number: </b><p className="card-text">{value.admno}</p>
                                                    <b>Class/Grade: </b><p className="card-text">{value.class}</p>
                                                    <a href="#" className="btn btn-primary">Select</a>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                }
                            )}

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default ViewStudent