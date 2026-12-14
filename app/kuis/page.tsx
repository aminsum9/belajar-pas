'use client'

import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

interface Scores {
    visual: number
    auditory: number
    kinesthetic: number
}

type CategoryKey = 'visual' | 'auditory' | 'kinesthetic';

interface result {
    scores: Scores
    dominant: string[]
    dominantNames: string[]
    advice: string[]
}

export default function Kuis() {
    const [pageType, setPageType] = useState("start-page")
    const [resultData, setResultData] = useState<result>({
        scores: {
            visual: 0,
            auditory: 0,
            kinesthetic: 0
        },
        dominant: [],
        dominantNames: [],
        advice: []
    })

    function saveToLocalStorage(name: string, email: string) {
        localStorage.setItem("name", name)
        localStorage.setItem("email", email)
    }


    function getLearningResult(answers: Scores) {
        const scores = answers
        const maxScore = Math.max(...Object.values(scores));

        // Mencari kategori dengan skor tertinggi
        const dominant = Object.keys(scores).filter(
            (key) => scores[key as CategoryKey] === maxScore
        );

        const recommendations = {
            visual: [
                "Gunakan mind map dan diagram.",
                "Buat catatan dengan warna berbeda.",
                "Pelajari materi melalui infografis.",
                "Gunakan video pembelajaran."
            ],

            auditory: [
                "Dengarkan podcast pembelajaran.",
                "Diskusikan materi dengan teman.",
                "Jelaskan kembali materi secara verbal.",
                "Gunakan rekaman suara untuk belajar."
            ],

            kinesthetic: [
                "Perbanyak praktik langsung.",
                "Buat proyek kecil.",
                "Gunakan simulasi dan eksperimen.",
                "Kerjakan latihan secara berulang."
            ]
        };

        const categoryNames = {
            visual: "Visual",
            auditory: "Auditori",
            kinesthetic: "Kinestetik"
        };

        // Menggabungkan rekomendasi berdasarkan kategori dominan
        const advice = dominant.flatMap(
            (key) => recommendations[key as CategoryKey]
        );

        setPageType("result-page")
        setResultData({
            scores,
            dominant,
            dominantNames: dominant.map(
                (key) => categoryNames[key as CategoryKey]
            ),
            advice
        });
    }

    return (
        <div className='w-100' >
            {pageType == "start-page" && <StartPage setPageType={(name, email) => {
                if(name == "" || email == "") return alert("Nama dan Email harus diisi!")
                saveToLocalStorage(name, email)
                setPageType("question-page")
            }} />}
            {pageType == "question-page" && <QuestionPage submit={(scores: Scores) => { getLearningResult(scores) }} />}
            {pageType == "result-page" && <ResultPage result={resultData} backToFirstPage={() => { setPageType("start-page") }} />}
        </div>
    )
}

interface StartPageProps {
    setPageType: (name: string, email: string) => void
}

function StartPage(props: StartPageProps) {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    return (
        <div className='row row-cols-2 w-100 m-0' >
            <div className='col-7 w-start-page-left bg-[#F5DE0F] p-10' >
                <h1 style={{ fontSize: 70, fontWeight: 'bold' }}>Start the Test</h1>
            </div>
            <div className='col-5 w-start-page-right flex flex-col items-start justify-center' >
                <div className="input-group mb-3 flex">
                    <input value={name} onChange={(e) => { setName(e.target.value) }} type="text" className="form-control" placeholder="Name" aria-label="Name" aria-describedby="basic-addon1" />
                </div>
                <div className="input-group mb-3 flex">
                    <input value={email} onChange={(e) => { setEmail(e.target.value) }} type="email" className="form-control" placeholder="Email" aria-label="Email" aria-describedby="basic-addon1" />
                </div>
                <button className='btn btn-success' onClick={() => { props.setPageType(name, email) }} >Mulai</button>
            </div>
        </div>
    )
}

interface QuestionPageProps {
    submit: (scores: Scores) => void
}

function QuestionPage(props: QuestionPageProps) {
    const [answers, setAnswers] = useState({ q1: "", q2: "", q3: "", q4: "", q5: "", q6: "", q7: "", q8: "" })
    const questions = [
        {
            question: "Ketika mempelajari sesuatu yang benar-benar baru, metode apa yang paling menarik bagimu?",
            options: [
                { option: "A", answer: "Melihat gambar, diagram, infografis, atau video." },
                { option: "B", answer: "Mendengarkan seseorang menjelaskan materi." },
                { option: "C", answer: "Langsung mencoba atau mempraktikkan materi tersebut." }
            ]
        },
        {
            question: "Ketika kamu harus mengingat informasi yang cukup rumit, apa yang biasanya membantumu?",
            options: [
                { option: "A", answer: "Membayangkan bentuk, warna, atau susunan informasi." },
                { option: "B", answer: "Mengingat suara, penjelasan, atau percakapan." },
                { option: "C", answer: "Mengingat pengalaman ketika melakukan sesuatu." }
            ]
        },
        {
            question: "Ketika belajar dari sebuah tutorial, format mana yang paling kamu sukai?",
            options: [
                { option: "A", answer: "Tutorial dengan gambar, ilustrasi, dan diagram." },
                { option: "B", answer: "Tutorial berupa penjelasan suara atau podcast." },
                { option: "C", answer: "Tutorial langsung praktik langkah demi langkah." }
            ]
        },
        {
            question: "Jika kamu harus memahami cara menggunakan aplikasi baru, apa yang akan kamu lakukan?",
            options: [
                { option: "A", answer: "Melihat screenshot atau diagram tampilan aplikasi." },
                { option: "B", answer: "Meminta seseorang menjelaskan cara menggunakannya." },
                { option: "C", answer: "Langsung membuka aplikasi dan mencoba fitur-fiturnya." }
            ]
        },
        {
            question: "Ketika mengikuti kelas atau pelatihan, aktivitas apa yang membuatmu paling tertarik?",
            options: [
                { option: "A", answer: "Melihat presentasi, ilustrasi, dan video." },
                { option: "B", answer: "Mendengarkan penjelasan dan berdiskusi." },
                { option: "C", answer: "Mengerjakan latihan, simulasi, atau proyek langsung." }
            ]
        },
        {
            question: "Ketika kamu mengalami kesulitan memahami suatu konsep, apa yang biasanya kamu lakukan?",
            options: [
                { option: "A", answer: "Mencari diagram atau visualisasi yang menjelaskan konsep itu." },
                { option: "B", answer: "Meminta orang lain menjelaskan dengan kata-kata." },
                { option: "C", answer: "Mencoba contoh atau eksperimen sendiri." }
            ]
        },
        {
            question: "Bagaimana cara yang paling nyaman bagimu ketika menghafal atau mempelajari materi untuk ujian?",
            options: [
                { option: "A", answer: "Membuat mind map, catatan berwarna, atau kartu bergambar." },
                { option: "B", answer: "Membaca materi dengan suara keras atau berdiskusi." },
                { option: "C", answer: "Mengerjakan soal latihan dan praktik berulang kali." }
            ]
        },
        {
            question: "Jika diberi waktu luang untuk mempelajari keterampilan baru, aktivitas apa yang paling mungkin kamu pilih?",
            options: [
                { option: "A", answer: "Menonton video demonstrasi dan melihat ilustrasi." },
                { option: "B", answer: "Mengikuti kelas audio, mendengarkan mentor, atau berdiskusi." },
                { option: "C", answer: "Mencoba sendiri melalui proyek atau praktik langsung." }
            ]
        },
    ]

    const changeAnswer = (name: string, ans: string) => {
        setAnswers(prev => ({ ...prev, [name]: ans }))
    }

    const countScores = () => {
        let visual: number = 0
        let auditory: number = 0
        let kinesthetic: number = 0

        for (let i = 0; i < Object.keys(answers).length; i++) {
            const item = Object.values(answers)[i];
            switch (item) {
                case "A":
                    visual++
                    break;
                case "B":
                    auditory++
                    break;
                case "C":
                    kinesthetic++
                    break;

                default:
                    break;
            }
        }

        if (visual + auditory + kinesthetic != 8) {
            return alert("Anda harus menjawab semua pertanyaan!")
        }

        props.submit({
            visual: visual,
            auditory: auditory,
            kinesthetic: kinesthetic
        })
    }

    return (
        <div className='container pt-10 pb-10' >
            <div className='mb-10' >
                {questions.map((item, index) => {
                    return (
                        <div className='mb-5' >
                            <h6>{item.question}</h6>
                            <div>{item.options.map(opt => (<div><input className='me-2' onChange={(e) => changeAnswer('q' + (index + 1).toString(), opt.option)} type="radio" name={'q' + (index + 1).toString()} />{opt.option}. {opt.answer}</div>))}</div>
                        </div>
                    )
                })}
            </div>
            <button className='btn btn-success' onClick={() => { countScores() }} >Kumpulkan</button>
        </div>
    )
}

interface ResultPageProps {
    result: result
    backToFirstPage: () => void
}

function ResultPage(props: ResultPageProps) {
    const [name,setName] = useState("")

    useEffect(() => {
        getLocalStorage()
    },[])

    async function getLocalStorage() {
        const name = await localStorage.getItem("name")
        setName(name || "")
    }

    return (
        <div className='flex items-center justify-center' >
            <div className='w-result-page card mt-10 p-10' >
                <h1>Hasil</h1>
                <h5>Hi {name}, berikut hasil gaya belajar anda..</h5>
                <p><span className='font-bold' >Visual:</span> {props.result.scores.visual}</p>
                <p><span className='font-bold' >Auditori:</span> {props.result.scores.auditory}</p>
                <p><span className='font-bold' >Kinestetik:</span> {props.result.scores.kinesthetic}</p>
                <p><span className='font-bold' >Dominan:</span> {props.result.dominantNames.map(i => i + ", ")}</p>
                <p><span className='font-bold' >Saran:</span></p>
                <ul className='mb-5' >
                    {props.result.advice.map(i => (<li>- {i}</li>))}
                </ul>
                <button className='btn btn-success' onClick={() => { props.backToFirstPage() }} >Kembali ke Halaman Awal</button>
            </div>
        </div>
    )
}