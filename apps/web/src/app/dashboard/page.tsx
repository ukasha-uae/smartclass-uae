'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Student {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  totalXP: number;
  level: number;
  lessonsCompleted: number;
  arenaWins: number;
  accuracy: number;
  studyTime: number; // in minutes
  lastActive: Date;
  weakAreas: string[];
  achievements: number;
}

interface ClassStats {
  totalStudents: number;
  avgAccuracy: number;
  avgLevel: number;
  totalStudyHours: number;
  completedLessons: number;
}

// Mock data
const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Ahmed Al Mansoori',
    avatar: '👨',
    grade: 'Grade 8',
    totalXP: 2450,
    level: 15,
    lessonsCompleted: 18,
    arenaWins: 23,
    accuracy: 84,
    studyTime: 1250,
    lastActive: new Date(),
    weakAreas: ['Algebra', 'Geometry'],
    achievements: 6
  },
  {
    id: '2',
    name: 'Fatima Al Zaabi',
    avatar: '👧',
    grade: 'Grade 8',
    totalXP: 3100,
    level: 18,
    lessonsCompleted: 25,
    arenaWins: 31,
    accuracy: 91,
    studyTime: 1680,
    lastActive: new Date(),
    weakAreas: ['Physics'],
    achievements: 9
  },
  {
    id: '3',
    name: 'Mohammed Al Suwaidi',
    avatar: '👦',
    grade: 'Grade 8',
    totalXP: 1850,
    level: 13,
    lessonsCompleted: 14,
    arenaWins: 18,
    accuracy: 78,
    studyTime: 920,
    lastActive: new Date(Date.now() - 86400000),
    weakAreas: ['Chemistry', 'Math'],
    achievements: 5
  },
  {
    id: '4',
    name: 'Aisha Al Dhaheri',
    avatar: '👩',
    grade: 'Grade 8',
    totalXP: 2890,
    level: 17,
    lessonsCompleted: 22,
    arenaWins: 27,
    accuracy: 88,
    studyTime: 1420,
    lastActive: new Date(),
    weakAreas: ['Biology'],
    achievements: 8
  },
  {
    id: '5',
    name: 'Omar Al Kaabi',
    avatar: '🧒',
    grade: 'Grade 8',
    totalXP: 1420,
    level: 11,
    lessonsCompleted: 10,
    arenaWins: 12,
    accuracy: 72,
    studyTime: 680,
    lastActive: new Date(Date.now() - 172800000),
    weakAreas: ['Math', 'Physics', 'English'],
    achievements: 3
  }
];

const classStats: ClassStats = {
  totalStudents: 5,
  avgAccuracy: 82.6,
  avgLevel: 14.8,
  totalStudyHours: 97.5,
  completedLessons: 89
};

export default function ParentDashboardPage() {
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(mockStudents[0]);
  const [viewMode, setViewMode] = useState<'overview' | 'individual'>('overview');

  const getActiveStatus = (lastActive: Date): { text: string; color: string } => {
    const hoursAgo = (Date.now() - lastActive.getTime()) / (1000 * 60 * 60);
    if (hoursAgo < 24) return { text: 'Active today', color: 'text-green-600' };
    if (hoursAgo < 48) return { text: 'Active yesterday', color: 'text-yellow-600' };
    return { text: `${Math.floor(hoursAgo / 24)} days ago`, color: 'text-red-600' };
  };

  const exportReport = (student: Student) => {
    alert(`Exporting report for ${student.name}...\n(Firebase + PDF generation would be implemented here)`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 mb-6 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Parent Dashboard</h1>
              <p className="text-xl text-gray-600" dir="rtl">لوحة تحكم ولي الأمر</p>
            </div>
            <Link 
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-colors"
            >
              ← Back Home
            </Link>
          </div>

          {/* View Toggle */}
          <div className="flex gap-4">
            <button
              onClick={() => setViewMode('overview')}
              className={`flex-1 py-4 rounded-xl font-bold transition-all ${
                viewMode === 'overview'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📊 Class Overview
            </button>
            <button
              onClick={() => setViewMode('individual')}
              className={`flex-1 py-4 rounded-xl font-bold transition-all ${
                viewMode === 'individual'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              👤 Individual Progress
            </button>
          </div>
        </div>

        {viewMode === 'overview' ? (
          <>
            {/* Class Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">👥</div>
                <div className="text-3xl font-bold text-blue-600">{classStats.totalStudents}</div>
                <div className="text-sm text-gray-600">Total Students</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">✅</div>
                <div className="text-3xl font-bold text-green-600">{classStats.avgAccuracy}%</div>
                <div className="text-sm text-gray-600">Avg Accuracy</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">⭐</div>
                <div className="text-3xl font-bold text-yellow-600">{classStats.avgLevel}</div>
                <div className="text-sm text-gray-600">Avg Level</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">⏰</div>
                <div className="text-3xl font-bold text-purple-600">{classStats.totalStudyHours}h</div>
                <div className="text-sm text-gray-600">Study Hours</div>
              </div>
            </div>

            {/* Students Table */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Students Performance</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-4 font-bold text-gray-700">Student</th>
                      <th className="text-center py-4 px-4 font-bold text-gray-700">Level</th>
                      <th className="text-center py-4 px-4 font-bold text-gray-700">Lessons</th>
                      <th className="text-center py-4 px-4 font-bold text-gray-700">Accuracy</th>
                      <th className="text-center py-4 px-4 font-bold text-gray-700">Study Time</th>
                      <th className="text-center py-4 px-4 font-bold text-gray-700">Status</th>
                      <th className="text-center py-4 px-4 font-bold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(student => {
                      const status = getActiveStatus(student.lastActive);
                      return (
                        <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="text-4xl">{student.avatar}</div>
                              <div>
                                <div className="font-bold text-gray-900">{student.name}</div>
                                <div className="text-sm text-gray-600">{student.grade}</div>
                              </div>
                            </div>
                          </td>
                          <td className="text-center py-4 px-4">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">
                              {student.level}
                            </span>
                          </td>
                          <td className="text-center py-4 px-4">
                            <span className="font-bold text-gray-900">{student.lessonsCompleted}</span>
                          </td>
                          <td className="text-center py-4 px-4">
                            <span className={`font-bold ${
                              student.accuracy >= 85 ? 'text-green-600' : 
                              student.accuracy >= 70 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {student.accuracy}%
                            </span>
                          </td>
                          <td className="text-center py-4 px-4">
                            <span className="font-bold text-gray-900">
                              {Math.round(student.studyTime / 60)}h
                            </span>
                          </td>
                          <td className="text-center py-4 px-4">
                            <span className={`text-sm font-bold ${status.color}`}>
                              {status.text}
                            </span>
                          </td>
                          <td className="text-center py-4 px-4">
                            <button
                              onClick={() => {
                                setSelectedStudent(student);
                                setViewMode('individual');
                              }}
                              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : selectedStudent && (
          <>
            {/* Student Selector */}
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-xl">
              <label className="block text-sm font-bold text-gray-700 mb-2">Select Student</label>
              <select
                value={selectedStudent.id}
                onChange={(e) => setSelectedStudent(students.find(s => s.id === e.target.value) || null)}
                className="w-full p-4 border-2 border-gray-300 rounded-xl font-bold text-gray-900"
              >
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.avatar} {student.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Student Profile */}
            <div className="bg-white rounded-3xl p-8 mb-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-6xl">
                    {selectedStudent.avatar}
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-2">{selectedStudent.name}</h2>
                    <p className="text-xl text-gray-600">{selectedStudent.grade}</p>
                    <div className="flex gap-3 mt-2">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                        Level {selectedStudent.level}
                      </span>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                        {selectedStudent.achievements} Achievements
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => exportReport(selectedStudent)}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold transition-colors"
                >
                  📄 Export Report
                </button>
              </div>

              {/* Progress Bar */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-3xl font-bold">Level {selectedStudent.level}</div>
                    <div className="text-sm opacity-90">{selectedStudent.totalXP} XP</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm opacity-90">Next Level</div>
                    <div className="text-2xl font-bold">
                      {Math.pow(selectedStudent.level, 2) * 100 - selectedStudent.totalXP} XP
                    </div>
                  </div>
                </div>
                <div className="w-full h-4 bg-white/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white rounded-full"
                    style={{ 
                      width: `${((selectedStudent.totalXP - Math.pow(selectedStudent.level - 1, 2) * 100) / 
                        (Math.pow(selectedStudent.level, 2) * 100 - Math.pow(selectedStudent.level - 1, 2) * 100)) * 100}%` 
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">📚</div>
                <div className="text-3xl font-bold text-blue-600">{selectedStudent.lessonsCompleted}</div>
                <div className="text-sm text-gray-600">Lessons Completed</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">🏆</div>
                <div className="text-3xl font-bold text-yellow-600">{selectedStudent.arenaWins}</div>
                <div className="text-sm text-gray-600">Arena Wins</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">✅</div>
                <div className="text-3xl font-bold text-green-600">{selectedStudent.accuracy}%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
                <div className="text-4xl mb-2">⏰</div>
                <div className="text-3xl font-bold text-purple-600">
                  {Math.round(selectedStudent.studyTime / 60)}h
                </div>
                <div className="text-sm text-gray-600">Study Time</div>
              </div>
            </div>

            {/* Weak Areas */}
            <div className="bg-white rounded-3xl p-8 mb-6 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                🎯 Areas Needing Attention
              </h3>
              <div className="flex flex-wrap gap-3">
                {selectedStudent.weakAreas.map(area => (
                  <span key={area} className="bg-red-100 text-red-800 px-4 py-2 rounded-xl font-bold">
                    ⚠️ {area}
                  </span>
                ))}
              </div>
              <p className="text-gray-600 mt-4">
                <strong>Recommendation:</strong> Focus on additional practice in these areas. 
                Consider 15-20 minutes of daily targeted exercises.
              </p>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">📈 Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
                  <div className="text-3xl">✅</div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">Completed: Linear Equations</div>
                    <div className="text-sm text-gray-600">Grade 8 Math • 2 hours ago</div>
                  </div>
                  <div className="text-green-600 font-bold">92%</div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
                  <div className="text-3xl">🏆</div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">Won Arena Match</div>
                    <div className="text-sm text-gray-600">Quick Match • 5 hours ago</div>
                  </div>
                  <div className="text-blue-600 font-bold">+25 XP</div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
                  <div className="text-3xl">🔬</div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">Completed Virtual Lab</div>
                    <div className="text-sm text-gray-600">Simple Pendulum • Yesterday</div>
                  </div>
                  <div className="text-purple-600 font-bold">+50 XP</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
