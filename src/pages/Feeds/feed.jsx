import React from 'react'
import Card from '../../Components/Card/card.jsx'

const Feed = () => {
    return (
        <div className='px-5 x1:px-50 py-5 flex gap-5 w-full mt-5 bg-gray-100'>
            {/*Right Content*/}
            <div className='w-[21%] sm:block sm:w-[23%] hidden py-5'>
                <div> <ProfileCard />   </div>
            </div>

            {/*Middle Content*/}
            <div>

            </div>

            {/*Left Content*/}
            <div>

            </div>
        </div>
    )
}

export default Feed;
