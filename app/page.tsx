'use client'

import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import CuriousImg from './assets/curious.png'

import Step1 from './assets/step-1.png'
import Step2 from './assets/step-2.png'
import Step3 from './assets/step-3.png'
import Step4 from './assets/step-4.png'
import Step5 from './assets/step-5.png'
import Step6 from './assets/step-6.png'

import BelajarPasMobile from './assets/belajar-pas-mobile.jpeg'

import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-white">
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
    </div>
  );
}

// #26FB04

function Page1() {
  return (
    <div className='bg-[#F5DE0F]' >
      <div className='container pt-20 pb-20' >
        <div className="row" >
          <div className='col p-10 lp-w-card' >
            <h1 className='font-bold' >Belajar Pas</h1>
            <h6>Berakar dari masalah...</h6>
            <p>Untuk pelajar atau seseorang yang ingin mengukur gaya belajarnya tetapi mungkin belum banyak yang tahu website yang tepat untuk secara spesifik melakukan tes dan mendapatkan hasil dari gaya belajarnya dimana.</p>
            <h6>Manfaat...</h6>
            <p className="mb-5" >Website Belajar Pas berusaha membantu pelajar atau seseorang mencari tahu gaya belajar yang paling efektif untuk seseorang tersebut menangkap materi pelajaran.</p>
            <button type="button" onClick={() => { window.location.href = "/kuis" }} className="btn bg-success text-white" >Mulai Sekarang</button>
          </div>
          <div className='col flex lp-w-card items-center justify-center' >
            <Image alt="curious" src={CuriousImg} className='md:w-[300px]' />
          </div>
        </div>
      </div>
    </div>
  )
}

function Page2() {
  return (
    <div className='flex flex-col items-center justify-center container pt-20 pb-20' >
      <h1 className='mb-5'>Bagaimana cara kerjanya?</h1>
      <p>User menjawab semua pertanyaan yang disediakan, mengumpulkan jawaban, dan mendapatkan hasil gaya belajar user</p>
    </div>
  )
}

function Page3() {
  return (
    <div className='flex flex-col items-center justify-center container pt-20 pb-20' >
      <h1 className='mb-5'>Alur Pengunjung</h1>
      <div className='row row-cols-2' >
        <div className='col min-h-100 lp-w-card flex items-center justify-center' ><Image alt="step-1" src={Step1} className='w-[500px]' /></div>
        <div className='col min-h-100 lp-w-card bg-[#34eb74] p-10 text-white' ><h3>1. Mengunjungi website BelajarPas</h3></div>
        <div className='col min-h-100 lp-w-card bg-[#F5DE0F] p-10' ><h3>2. Mengklik tombol "Mulai Sekarang"</h3></div>
        <div className='col min-h-100 lp-w-card flex items-center justify-center' ><Image alt="step-1" src={Step2} className='w-[500px]' /></div>
        <div className='col min-h-100 lp-w-card flex items-center justify-center' ><Image alt="step-1" src={Step3} className='w-[500px]' /></div>
        <div className='col min-h-100 lp-w-card bg-[#34eb74] p-10 text-white' ><h3>3. Mengisi Nama dan Email dan mengklik tombol "Mulai"</h3></div>
        <div className='col min-h-100 lp-w-card bg-[#F5DE0F] p-10' ><h3>4. Mengerjakan semua soal yang diberikan</h3></div>
        <div className='col min-h-100 lp-w-card flex items-center justify-center' ><Image alt="step-1" src={Step4} className='w-[500px]' /></div>
        <div className='col min-h-100 lp-w-card flex items-center justify-center' ><Image alt="step-1" src={Step5} className='w-[500px]' /></div>
        <div className='col min-h-100 lp-w-card bg-[#34eb74] p-10 text-white' ><h3>5. Mengumpulkan jawaban dengan mengklik tombol "Kumpulkan"</h3></div>
        <div className='col min-h-100 lp-w-card bg-[#F5DE0F] p-10' ><h3>6. Mendapatkan hasil dan saran</h3></div>
        <div className='col min-h-100 lp-w-card flex items-center justify-center' ><Image alt="step-1" src={Step6} className='w-[500px]' /></div>
      </div>
    </div>
  )
}

function Page4() {
  return (
    <div className='container flex flex-row pt-20 pb-20' >
      <div>
        <div className='min-h-50 lp-w-card flex items-center justify-center' >
          <div className='border-1' >
            <Image alt="step-1" src={BelajarPasMobile} className='w-[200px]' />
          </div>
        </div>
      </div>
      <div className='p-2' >
        <p>Anda juga bisa melakukan pengerjaan soal menggunakan smartphone, proses dan hasil yang ditampilkan sama dengan di tampilan desktop.</p>
      </div>
    </div>
  )
}