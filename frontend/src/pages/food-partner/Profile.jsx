import React, { useState, useEffect, use } from 'react'
import '../../styles/profile.css'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const Profile = () => {
    const { id } = useParams()
    const [ profile, setProfile ] = useState(null)
    const [ videos, setVideos ] = useState([])

    useEffect(() => {
        axios.get(`http://localhost:3000/api/foodpartner/${id}`, { withCredentials: true })
            .then(response => {
                setProfile(response.data.foodPartner)
                setVideos(response.data.foodPartner.foodItems)
            })
    }, [ id ])


    return (
        <main className="profile-page">
            <section className="profile-card">
                <div className="profile-card-left">
                    <div className="profile-avatar-wrap">
                        <img className="profile-avatar" src={profile?.avatar || 'https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60'} alt={profile?.name || 'avatar'} />
                    </div>
                </div>

                <div className="profile-card-right">
                    <div className="profile-top-right">
                        <div className="profile-pills">
                            <span className="profile-pill brand">{profile?.name ?? 'business name'}</span>
                            <span className="profile-pill address">{profile?.address ?? 'Address'}</span>
                        </div>
                    </div>

                    <div className="profile-stats-row centered">
                        <div className="profile-stat">
                            <div className="profile-stat-value">{profile?.totalMeals ?? 30}</div>
                            <div className="profile-stat-label">total meals</div>
                        </div>
                        <div className="profile-stat">
                            <div className="profile-stat-value">{profile?.customersServed ?? 300}</div>
                            <div className="profile-stat-label">customer served</div>
                        </div>
                    </div>
                </div>
            </section>

            <hr className="profile-sep" />

            <section className="profile-grid" aria-label="Videos">
                {videos.map((v) => (
                    <div key={v.id} className="profile-grid-item">
                        {/* Placeholder tile; replace with <video> or <img> as needed */}


                        <video
                            className="profile-grid-video"
                            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                            src={v.video} muted ></video>


                    </div>
                ))}
            </section>
        </main>
    )
}

export default Profile