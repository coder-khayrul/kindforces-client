import React, { useState } from 'react';

const DatePicker = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    return (
        <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            isClearable
            placeholderText="I have been cleared!"
        />
    );
};

export default DatePicker;