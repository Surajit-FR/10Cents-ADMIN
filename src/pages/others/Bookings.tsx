import React, { useEffect } from 'react'
import BookingsTable from '../../components/core/Bookings/BookingsTable'
import { useDispatch, useSelector } from 'react-redux'
import { GetAllUserRequest } from '../../store/reducers/UserReducers'
import { AppDispatch, RootState } from '../../store/Store'

function Bookings() {
    const dispatch = useDispatch<AppDispatch>()
    const { userData } = useSelector((state: RootState) => state.userSlice)

    useEffect(() => {
        dispatch(GetAllUserRequest("userSlice/GetAllUserRequest"))
    }, [dispatch])
  return (
    <>
    {userData && userData.userData && userData.userData.length > 0 && (

        <BookingsTable userData={userData} />
    )}
    </>
  )
}

export default Bookings 