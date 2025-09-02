import React from 'react';

const Welcome = ({name, age}) => {
    return (
        <div>
            <p style={{color:"red"}}>{name}, How are you?</p>
            <p>your age is {age}</p>
        </div>
    );
};

export default Welcome;