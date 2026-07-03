import React, { use } from 'react';


import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

// এখানে 'markPromise' রিসিভ করুন কারণ App.jsx থেকে আপনি ওই নামেই পাঠাচ্ছেন
const MarkChart = ({ markPromise }) => {
    // যদি আপনি সরাসরি ডেটা পাঠান তবে নিচের লাইনটি দরকার নেই
    // তবে আপাতত এরর ঠেকাতে একটি চেক বসিয়ে দিন
    if (!markPromise) return <p>Loading...</p>;

    const marksChartData = markPromise.map(student => {
        const math = student.grades?.math || 0;
        const science = student.grades?.science || 0;
        const english = student.grades?.english || 0;
        const avg = (math + science + english) / 3;

        return {
            name: student.name,
            avg: parseFloat(avg.toFixed(2))
        }
    });

    return (
        <div className='mt-10'>
            <h2 className="text-3xl mb-4">Students Average Marks</h2>
            <BarChart width={800} height={400} data={marksChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avg" fill="#2563eb" />
            </BarChart>
        </div>
    );
};

export default MarkChart;