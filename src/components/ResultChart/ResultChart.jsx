import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
const resultData = [
  {
    "id": 101,
    "name": "Rahat Karim",
    "math": 85,
    "english": 78,
    "science": 92
  },
  {
    "id": 102,
    "name": "Nusrat Jahan",
    "math": 92,
    "english": 88,
    "science": 85
  },
  {
    "id": 103,
    "name": "Arif Ahmed",
    "math": 74,
    "english": 82,
    "science": 79
  },
  {
    "id": 104,
    "name": "Sultana Razia",
    "math": 88,
    "english": 91,
    "science": 84
  },
  {
    "id": 105,
    "name": "Tanvir Hossain",
    "math": 65,
    "english": 70,
    "science": 68
  },
  {
    "id": 106,
    "name": "Mehedi Hasan",
    "math": 95,
    "english": 85,
    "science": 90
  },
  {
    "id": 107,
    "name": "Farhana Yasmin",
    "math": 81,
    "english": 79,
    "science": 83
  },
  {
    "id": 108,
    "name": "Sabbir Rahman",
    "math": 70,
    "english": 75,
    "science": 72
  },
  {
    "id": 109,
    "name": "Jannatul Ferdous",
    "math": 89,
    "english": 94,
    "science": 87
  },
  {
    "id": 110,
    "name": "Rashed Khan",
    "math": 77,
    "english": 80,
    "science": 75
  }
]
const ResultChart = () => {
    return (
        <div>
            <LineChart width={400} height={300} data={resultData}>
              <XAxis dataKey="name"></XAxis>
              <YAxis></YAxis>
            <Line dataKey= "math" stroke='red' ></Line>
            <Line dataKey='science' stroke='blue' ></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;