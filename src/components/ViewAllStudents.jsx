import React, { useState } from 'react'
import StudentNavbar from './StudentNavbar'

const ViewAllStudents = () => {

    const [studentsData, setStudentsData] = new useState(
        [
            { "name": "Neil", "grade": "Grade 8", "profilepic": "https://www.fastweb.com/uploads/article_photo/photo/2036641/10-ways-to-be-a-better-student.jpeg" },
            { "name": "Noopura", "grade": "Grade 11", "profilepic": "https://www.shutterstock.com/image-photo/attractive-young-asian-female-college-600nw-2557619503.jpg" },
            { "name": "John", "grade": "Grade 10", "profilepic": "https://media.istockphoto.com/id/1438969575/photo/smiling-young-male-college-student-wearing-headphones-standing-in-a-classroom.jpg?s=612x612&w=0&k=20&c=yNawJP9JGXU6LOL262ME5M1U2xxNKQsvT7F9DZhZCh4=" },
            { "name": "Alice", "grade": "Grade 3", "profilepic": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3BcqjDP46mzkmx5X8-7J88BJmpS1AOx9i_Q&s" },
            { "name": "Bob", "grade": "Grade 12", "profilepic": "https://c8.alamy.com/comp/E3M79N/male-high-school-student-studying-at-desk-in-classroom-E3M79N.jpg" },
            { "name": "Amrit", "grade": "Grade 7", "profilepic": "https://c8.alamy.com/comp/E3M79N/male-high-school-student-studying-at-desk-in-classroom-E3M79N.jpg" },
        ]
    )

    return (
        <div>
            <StudentNavbar />
            <div className="container">
                <div className="row">
                    <div className="col-col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                        <div className="row g-3">

                            {studentsData.map(
                                (value,index) => {
                                    return (
                                        <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">

                                <div class="card">
                                    <img src={value.profilepic} class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h5 class="card-title"> {value.name}</h5>
                                        <p class="card-text">{value.grade}</p>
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

export default ViewAllStudents