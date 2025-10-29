import React, { useState, useEffect, useRef } from 'react';
import { Bed, DoorOpen, DoorClosed, Calendar, CreditCard, User, Phone, Mail, X, Plus, Trash2, Music, Volume2, VolumeX, Tag, Gift, Percent, Sparkles, Home, MapPin } from 'lucide-react';

// Images des chambres
const roomImages = {
  Simple: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80',
  Double: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&auto=format&fit=crop&q=80',
  Suite: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80'
};

// العروض والخصومات
const promotions = [
  {
    id: 1,
    title: 'عرض نهاية الأسبوع',
    titleEn: 'Weekend Special',
    discount: 25,
    description: 'خصم 25% على جميع الحجوزات لنهاية الأسبوع',
    descriptionEn: '25% off on all weekend bookings',
    validUntil: '2025-12-31',
    code: 'WEEKEND25',
    color: 'from-purple-500 to-pink-500',
    icon: '🎉'
  },
  {
    id: 2,
    title: 'عرض الإقامة الطويلة',
    titleEn: 'Long Stay Offer',
    discount: 30,
    description: 'خصم 30% للإقامة 5 ليالي أو أكثر',
    descriptionEn: '30% off for 5+ nights stay',
    validUntil: '2025-12-31',
    code: 'LONGSTAY30',
    color: 'from-blue-500 to-cyan-500',
    icon: '🏨'
  },
  {
    id: 3,
    title: 'عرض العائلات',
    titleEn: 'Family Package',
    discount: 20,
    description: 'خصم 20% على الأجنحة العائلية',
    descriptionEn: '20% off on family suites',
    validUntil: '2025-12-31',
    code: 'FAMILY20',
    color: 'from-green-500 to-emerald-500',
    icon: '👨‍👩‍👧‍👦'
  },
  {
    id: 4,
    title: 'عرض شهر العسل',
    titleEn: 'Honeymoon Special',
    discount: 35,
    description: 'خصم 35% للعرسان الجدد',
    descriptionEn: '35% off for newlyweds',
    validUntil: '2025-12-31',
    code: 'HONEYMOON35',
    color: 'from-red-500 to-rose-500',
    icon: '💑'
  }
];

// Données initiales des chambres
const initialRooms = [
  { id: 1, number: '101', type: 'Simple', price: 5000, status: 'libre', floor: 1 },
  { id: 2, number: '102', type: 'Double', price: 8000, status: 'occupée', floor: 1, guest: 'Ahmed Benali' },
  { id: 3, number: '103', type: 'Suite', price: 15000, status: 'libre', floor: 1 },
  { id: 4, number: '201', type: 'Simple', price: 5000, status: 'libre', floor: 2 },
  { id: 5, number: '202', type: 'Double', price: 8000, status: 'libre', floor: 2 },
  { id: 6, number: '203', type: 'Suite', price: 15000, status: 'occupée', floor: 2, guest: 'Fatima Zohra' },
  { id: 7, number: '301', type: 'Simple', price: 5000, status: 'libre', floor: 3 },
  { id: 8, number: '302', type: 'Double', price: 8000, status: 'occupée', floor: 3, guest: 'Karim Mansouri' },
  { id: 9, number: '303', type: 'Suite', price: 15000, status: 'libre', floor: 3 },
];

function App() {
  // تحميل البيانات المحفوظة من localStorage أو استخدام البيانات الافتراضية
  const [rooms, setRooms] = useState(() => {
    const savedRooms = localStorage.getItem('hotelRooms');
    return savedRooms ? JSON.parse(savedRooms) : initialRooms;
  });
  
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showReservation, setShowReservation] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [filter, setFilter] = useState('tous');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showPromotions, setShowPromotions] = useState(false);
  const [showHomePage, setShowHomePage] = useState(true); // صفحة رئيسية أو صفحة الغرف
  
  const [activePromotion, setActivePromotion] = useState(() => {
    const savedPromotion = localStorage.getItem('activePromotion');
    return savedPromotion ? JSON.parse(savedPromotion) : null;
  });
  
  const [reservationData, setReservationData] = useState({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    nights: 1
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  const [newRoomData, setNewRoomData] = useState({
    number: '',
    type: 'Simple',
    price: 5000,
    floor: 1
  });

  // حفظ البيانات تلقائياً عند أي تغيير
  useEffect(() => {
    localStorage.setItem('hotelRooms', JSON.stringify(rooms));
    console.log('💾 تم حفظ بيانات الغرف');
  }, [rooms]);

  // حفظ العرض النشط
  useEffect(() => {
    if (activePromotion) {
      localStorage.setItem('activePromotion', JSON.stringify(activePromotion));
      console.log('💾 تم حفظ العرض النشط');
    } else {
      localStorage.removeItem('activePromotion');
    }
  }, [activePromotion]);

  // تتبع حركة الماوس
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // تشغيل الموسيقى عند فتح الموقع
  useEffect(() => {
    // الموسيقى معطلة - التطبيق يعمل بشكل ممتاز بدونها
    console.log('ℹ️ التطبيق جاهز بدون موسيقى');
    
    // إخفاء رسالة الترحيب بعد 5 ثواني
    const welcomeTimer = setTimeout(() => {
      setShowWelcome(false);
    }, 5000);

    return () => {
      clearTimeout(welcomeTimer);
    };
  }, []);

  // Scroll Reveal Animation - الظهور التدريجي عند التمرير
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // مراقبة جميع العناصر التي تحتوي على class="scroll-reveal"
    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, [showHomePage]); // إعادة المراقبة عند تغيير الصفحة

  // التحكم في الموسيقى
  const toggleMusic = () => {
    if (audioElement) {
      if (isMusicPlaying) {
        audioElement.pause();
        setIsMusicPlaying(false);
      } else {
        audioElement.play();
        setIsMusicPlaying(true);
      }
    }
  };

  // حساب السعر بعد الخصم
  const calculateDiscountedPrice = (originalPrice, nights) => {
    if (!activePromotion) return originalPrice * nights;
    const discount = (originalPrice * activePromotion.discount) / 100;
    return (originalPrice - discount) * nights;
  };

  // تطبيق العرض
  const applyPromotion = (promo) => {
    setActivePromotion(promo);
    setShowPromotions(false);
    alert(`تم تطبيق العرض: ${promo.title}\nخصم ${promo.discount}%`);
  };

  // إعادة تعيين البيانات إلى الحالة الافتراضية
  const resetData = () => {
    if (window.confirm('هل أنت متأكد من إعادة تعيين جميع البيانات؟\nسيتم حذف جميع التغييرات!')) {
      localStorage.removeItem('hotelRooms');
      localStorage.removeItem('activePromotion');
      setRooms(initialRooms);
      setActivePromotion(null);
      alert('✅ تم إعادة تعيين البيانات بنجاح!');
      console.log('🔄 تم إعادة تعيين البيانات');
    }
  };

  // حساب موقع العناصر بناءً على الماوس
  const getParallaxStyle = (speed = 0.05) => {
    const x = (mousePosition.x - window.innerWidth / 2) * speed;
    const y = (mousePosition.y - window.innerHeight / 2) * speed;
    return {
      transform: `translate(${x}px, ${y}px)`
    };
  };

  // Statistiques
  const stats = {
    total: rooms.length,
    libre: rooms.filter(r => r.status === 'libre').length,
    occupée: rooms.filter(r => r.status === 'occupée').length
  };

  // Filtrer les chambres
  const filteredRooms = filter === 'tous' 
    ? rooms 
    : rooms.filter(r => r.status === filter);

  // Gérer la réservation
  const handleReservation = (room) => {
    setSelectedRoom(room);
    setShowReservation(true);
    setReservationData({
      name: '',
      phone: '',
      email: '',
      checkIn: '',
      checkOut: '',
      nights: 1
    });
  };

  // Calculer le nombre de nuits
  const calculateNights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
  };

  // Passer au paiement
  const proceedToPayment = () => {
    if (!reservationData.name || !reservationData.phone || !reservationData.checkIn || !reservationData.checkOut) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    setShowReservation(false);
    setShowPayment(true);
  };

  // Confirmer le paiement
  const confirmPayment = () => {
    if (!paymentData.cardNumber || !paymentData.cardName || !paymentData.expiryDate || !paymentData.cvv) {
      alert('Veuillez remplir toutes les informations de paiement');
      return;
    }

    // Mettre à jour le statut de la chambre
    setRooms(rooms.map(room => 
      room.id === selectedRoom.id 
        ? { ...room, status: 'occupée', guest: reservationData.name }
        : room
    ));

    alert(`Réservation confirmée pour ${reservationData.name}!\nChambre ${selectedRoom.number}\nMontant: ${(selectedRoom.price * reservationData.nights).toLocaleString()} DZD`);
    
    // Réinitialiser
    setShowPayment(false);
    setSelectedRoom(null);
    setPaymentData({
      cardNumber: '',
      cardName: '',
      expiryDate: '',
      cvv: ''
    });
  };

  // Libérer une chambre
  const checkoutRoom = (room) => {
    console.log('🔴 تم النقر على زر التحرير!');
    console.log('🔴 بيانات الغرفة:', room);
    console.log('🔴 رقم الغرفة:', room.number);
    console.log('🔴 حالة الغرفة:', room.status);
    
    if (window.confirm(`Libérer la chambre ${room.number}?`)) {
      console.log('✅ المستخدم نقر OK');
      const newRooms = rooms.map(r => 
        r.id === room.id 
          ? { ...r, status: 'libre', guest: undefined }
          : r
      );
      console.log('🔄 الغرف الجديدة:', newRooms);
      setRooms(newRooms);
      console.log('💾 تم استدعاء setRooms');
    } else {
      console.log('❌ المستخدم نقر Cancel');
    }
  };

  // Ajouter une nouvelle chambre
  const addNewRoom = () => {
    if (!newRoomData.number) {
      alert('Veuillez entrer un numéro de chambre');
      return;
    }

    // Vérifier si le numéro existe déjà
    if (rooms.some(r => r.number === newRoomData.number)) {
      alert('Ce numéro de chambre existe déjà!');
      return;
    }

    const newRoom = {
      id: Math.max(...rooms.map(r => r.id), 0) + 1,
      number: newRoomData.number,
      type: newRoomData.type,
      price: parseInt(newRoomData.price),
      floor: parseInt(newRoomData.floor),
      status: 'libre'
    };

    setRooms([...rooms, newRoom]);
    setShowAddRoom(false);
    setNewRoomData({
      number: '',
      type: 'Simple',
      price: 5000,
      floor: 1
    });
    alert(`Chambre ${newRoom.number} ajoutée avec succès!`);
  };

  // Supprimer une chambre
  const deleteRoom = (room) => {
    if (room.status === 'occupée') {
      alert('Impossible de supprimer une chambre occupée!');
      return;
    }

    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la chambre ${room.number}?`)) {
      setRooms(rooms.filter(r => r.id !== room.id));
      alert(`Chambre ${room.number} supprimée avec succès!`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 bg-pattern relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating orbs with parallax */}
        <div 
          className="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse-slow transition-transform duration-300 ease-out"
          style={getParallaxStyle(0.03)}
        ></div>
        <div 
          className="absolute top-1/4 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow transition-transform duration-300 ease-out" 
          style={{ animationDelay: '1s', ...getParallaxStyle(-0.02) }}
        ></div>
        <div 
          className="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-pulse-slow transition-transform duration-300 ease-out" 
          style={{ animationDelay: '2s', ...getParallaxStyle(0.04) }}
        ></div>
        
        {/* Small floating elements with parallax */}
        <div 
          className="absolute top-20 left-1/4 w-32 h-32 bg-indigo-300/10 rounded-full blur-2xl animate-float transition-transform duration-200 ease-out"
          style={getParallaxStyle(0.08)}
        ></div>
        <div 
          className="absolute top-1/2 right-1/4 w-40 h-40 bg-purple-300/10 rounded-full blur-2xl animate-float transition-transform duration-200 ease-out" 
          style={{ animationDelay: '1.5s', ...getParallaxStyle(-0.06) }}
        ></div>
        <div 
          className="absolute bottom-20 left-1/2 w-36 h-36 bg-blue-300/10 rounded-full blur-2xl animate-float transition-transform duration-200 ease-out" 
          style={{ animationDelay: '3s', ...getParallaxStyle(0.07) }}
        ></div>
        
        {/* Decorative shapes with parallax */}
        <div 
          className="absolute top-40 right-20 w-20 h-20 border-2 border-indigo-200/30 rounded-lg animate-rotate-slow transition-transform duration-150 ease-out"
          style={getParallaxStyle(0.1)}
        ></div>
        <div 
          className="absolute bottom-40 left-20 w-16 h-16 border-2 border-purple-200/30 rounded-full animate-float transition-transform duration-150 ease-out" 
          style={{ animationDelay: '2s', ...getParallaxStyle(-0.09) }}
        ></div>
        
        {/* نجوم متحركة */}
        <div className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-20 left-1/4 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-48 right-20 w-1 h-1 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '2.5s' }}></div>
        
        {/* مربعات متحركة */}
        <div 
          className="absolute top-1/4 left-10 w-12 h-12 border border-pink-300/20 rounded-lg animate-float"
          style={{ animationDelay: '0.5s', ...getParallaxStyle(0.08) }}
        ></div>
        <div 
          className="absolute top-2/3 right-16 w-10 h-10 border border-blue-300/20 rounded-lg animate-rotate-slow"
          style={{ animationDelay: '1s', ...getParallaxStyle(-0.07) }}
        ></div>
        <div 
          className="absolute bottom-1/4 left-1/3 w-8 h-8 border border-purple-300/20 rounded-lg animate-float"
          style={{ animationDelay: '1.5s', ...getParallaxStyle(0.06) }}
        ></div>
        
        {/* دوائر صغيرة متحركة */}
        <div 
          className="absolute top-1/3 right-1/4 w-6 h-6 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full animate-float blur-sm"
          style={{ animationDelay: '0.8s', ...getParallaxStyle(0.05) }}
        ></div>
        <div 
          className="absolute bottom-1/3 left-1/4 w-8 h-8 bg-gradient-to-br from-blue-200/20 to-indigo-200/20 rounded-full animate-float blur-sm"
          style={{ animationDelay: '1.2s', ...getParallaxStyle(-0.06) }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-to-br from-yellow-200/20 to-orange-200/20 rounded-full animate-float blur-sm"
          style={{ animationDelay: '2s', ...getParallaxStyle(0.04) }}
        ></div>
        
        {/* خطوط متحركة */}
        <div 
          className="absolute top-1/4 right-1/3 w-24 h-0.5 bg-gradient-to-r from-transparent via-indigo-300/30 to-transparent animate-float"
          style={{ animationDelay: '1s', ...getParallaxStyle(0.03) }}
        ></div>
        <div 
          className="absolute bottom-1/4 left-1/4 w-32 h-0.5 bg-gradient-to-r from-transparent via-purple-300/30 to-transparent animate-float"
          style={{ animationDelay: '2s', ...getParallaxStyle(-0.04) }}
        ></div>
        
        {/* Cursor follower - دائرة تتبع الماوس */}
        <div 
          className="absolute w-64 h-64 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl transition-all duration-500 ease-out"
          style={{
            left: mousePosition.x - 128,
            top: mousePosition.y - 128,
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
      
      {/* الصفحة الرئيسية */}
      {showHomePage ? (
        <div className="min-h-screen">
          {/* Header بسيط */}
          <header className="bg-white/80 backdrop-blur-md shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bed className="w-10 h-10 text-indigo-600" />
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">Hotel AZ</h1>
                    <p className="text-xs text-gray-600">فندق فاخر في قلب المدينة</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowHomePage(false)}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  إدارة الغرف
                </button>
              </div>
            </div>
          </header>

          {/* Hero Section - التعريف بالفندق */}
          <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="scroll-reveal fade-up text-5xl font-bold text-gray-900 mb-6">
                مرحباً بكم في Hotel AZ
              </h2>
              <p className="scroll-reveal fade-up delay-100 text-2xl text-gray-600 mb-4">Welcome to Hotel AZ</p>
              <p className="scroll-reveal fade-up delay-200 text-lg text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
                فندق فاخر يقدم لكم تجربة إقامة لا تُنسى في قلب المدينة. نوفر لكم أرقى الخدمات وأفضل المرافق لضمان راحتكم وسعادتكم.
              </p>
              <div className="flex justify-center gap-4 mb-12">
                <div className="scroll-reveal scale-in delay-300 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg">
                  <div className="text-3xl font-bold text-indigo-600">9</div>
                  <div className="text-sm text-gray-600">غرف فاخرة</div>
                </div>
                <div className="scroll-reveal scale-in delay-400 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg">
                  <div className="text-3xl font-bold text-green-600">24/7</div>
                  <div className="text-sm text-gray-600">خدمة مستمرة</div>
                </div>
                <div className="scroll-reveal scale-in delay-500 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg">
                  <div className="text-3xl font-bold text-purple-600">5★</div>
                  <div className="text-sm text-gray-600">تقييم ممتاز</div>
                </div>
              </div>
            </div>
          </section>

          {/* الموقع - GPS */}
          <section className="py-16 px-4 bg-white/50 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto">
              <h3 className="scroll-reveal fade-up text-4xl font-bold text-center text-gray-900 mb-12">
                📍 موقعنا
              </h3>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="scroll-reveal fade-left">
                  <h4 className="text-2xl font-bold text-gray-800 mb-4">العنوان</h4>
                  <p className="text-lg text-gray-700 mb-4">
                    🏨 Hotel AZ<br/>
                    📍 شارع الاستقلال، وسط المدينة<br/>
                    🇩🇿 الجزائر العاصمة، الجزائر<br/>
                    📞 +213 555 123 456<br/>
                    ✉️ contact@hotelaz.dz
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="https://maps.google.com/?q=36.7538,3.0588"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                    >
                      <MapPin className="w-5 h-5" />
                      فتح في خرائط Google
                    </a>
                  </div>
                </div>
                <div className="scroll-reveal fade-right bg-white rounded-lg shadow-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.1788!2d3.0588!3d36.7538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ1JzEzLjciTiAzwrAwMyczMS43IkU!5e0!3m2!1sen!2sdz!4v1234567890"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Hotel AZ Location"
                  ></iframe>
                </div>
              </div>
            </div>
          </section>

          {/* الخدمات */}
          <section className="py-16 px-4">
            <div className="max-w-6xl mx-auto">
              <h3 className="scroll-reveal fade-up text-4xl font-bold text-center text-gray-900 mb-12">
                ✨ خدماتنا المميزة
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="scroll-reveal scale-in delay-100 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                  <div className="text-5xl mb-4">🛏️</div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">غرف فاخرة</h4>
                  <p className="text-gray-600">
                    غرف مجهزة بأحدث المرافق والتقنيات لضمان راحتكم التامة
                  </p>
                </div>
                <div className="scroll-reveal scale-in delay-200 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                  <div className="text-5xl mb-4">🍽️</div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">مطعم راقي</h4>
                  <p className="text-gray-600">
                    مطعم يقدم أشهى المأكولات المحلية والعالمية
                  </p>
                </div>
                <div className="scroll-reveal scale-in delay-300 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                  <div className="text-5xl mb-4">🏊</div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">مسبح</h4>
                  <p className="text-gray-600">
                    مسبح داخلي مُدفأ متاح طوال العام
                  </p>
                </div>
                <div className="scroll-reveal scale-in delay-400 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                  <div className="text-5xl mb-4">💪</div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">صالة رياضية</h4>
                  <p className="text-gray-600">
                    صالة رياضية مجهزة بأحدث الأجهزة الرياضية
                  </p>
                </div>
                <div className="scroll-reveal scale-in delay-500 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                  <div className="text-5xl mb-4">🚗</div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">موقف سيارات</h4>
                  <p className="text-gray-600">
                    موقف سيارات مجاني ومؤمن لجميع النزلاء
                  </p>
                </div>
                <div className="scroll-reveal scale-in delay-600 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                  <div className="text-5xl mb-4">📶</div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">WiFi مجاني</h4>
                  <p className="text-gray-600">
                    إنترنت عالي السرعة مجاني في جميع أنحاء الفندق
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* زر الحجز */}
          <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="scroll-reveal fade-up text-4xl font-bold text-gray-900 mb-6">
                جاهز للحجز؟
              </h3>
              <p className="scroll-reveal fade-up delay-100 text-xl text-gray-600 mb-8">
                اطلع على غرفنا المتاحة واحجز الآن!
              </p>
              <button
                onClick={() => setShowHomePage(false)}
                className="scroll-reveal scale-in delay-200 px-12 py-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-2xl font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-2xl flex items-center gap-3 mx-auto"
              >
                <Calendar className="w-8 h-8" />
                عرض الغرف المتاحة والحجز
              </button>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-gray-900 text-white py-8 mt-20">
            <div className="max-w-6xl mx-auto px-4 text-center">
              <p className="text-lg mb-2">© 2025 Hotel AZ - جميع الحقوق محفوظة</p>
              <p className="text-sm text-gray-400">فندق فاخر في قلب الجزائر العاصمة</p>
            </div>
          </footer>
        </div>
      ) : (
        // صفحة الغرف (الصفحة الأصلية)
        <div>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-md animate-slideIn">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bed className="w-10 h-10 text-indigo-600 animate-bounce-slow" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Hotel AZ</h1>
                <p className="text-sm text-gray-600">Système de Gestion des Chambres</p>
              </div>
            </div>
            
            {/* Statistiques et contrôle musique */}
            <div className="flex items-center space-x-6">
              {/* زر العودة للصفحة الرئيسية */}
              <button
                onClick={() => setShowHomePage(true)}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition flex items-center gap-2"
                title="العودة للصفحة الرئيسية"
              >
                <Home className="w-5 h-5" />
                <span className="text-sm">الرئيسية</span>
              </button>
              
              <div className="text-center transform transition hover:scale-110">
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-xs text-gray-600">Total</div>
              </div>
              <div className="text-center transform transition hover:scale-110">
                <div className="text-2xl font-bold text-green-600">{stats.libre}</div>
                <div className="text-xs text-gray-600">Libres</div>
              </div>
              <div className="text-center transform transition hover:scale-110">
                <div className="text-2xl font-bold text-red-600">{stats.occupée}</div>
                <div className="text-xs text-gray-600">Occupées</div>
              </div>
              
              {/* زر العروض والخصومات */}
              <button
                onClick={() => setShowPromotions(true)}
                className="ml-2 p-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-110 relative"
                title="العروض والخصومات"
              >
                <Gift className="w-6 h-6 text-white animate-bounce-slow" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {promotions.length}
                </span>
              </button>

              {/* زر إعادة تعيين البيانات */}
              <button
                onClick={resetData}
                className="ml-2 p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition-all duration-300 transform hover:scale-110"
                title="إعادة تعيين البيانات"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filtres et bouton ajouter */}
      <div className="max-w-7xl mx-auto px-4 py-6 animate-fadeIn">
        <div className="flex justify-between items-center">
          <div className="flex space-x-4">
          <button
            onClick={() => setFilter('tous')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
              filter === 'tous'
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            Toutes les chambres
          </button>
          <button
            onClick={() => setFilter('libre')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
              filter === 'libre'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            Chambres libres
          </button>
          <button
            onClick={() => setFilter('occupée')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
              filter === 'occupée'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md'
            }`}
          >
            Chambres occupées
          </button>
          </div>
          
          <button
            onClick={() => setShowAddRoom(true)}
            className="btn-hover px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center space-x-2 animate-pulse-slow"
          >
            <Plus className="w-5 h-5" />
            <span>Ajouter une chambre</span>
          </button>
        </div>
      </div>

      {/* Liste des chambres */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room, index) => (
            <div
              key={room.id}
              style={{ animationDelay: `${index * 0.1}s` }}
              className={`animate-fadeIn card-interactive glow-on-hover bg-white/95 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                room.status === 'libre' ? 'border-2 border-green-400' : 'border-2 border-red-400'
              }`}
            >
              {/* Image de la chambre */}
              <div className="relative h-48 overflow-hidden group">
                <img 
                  src={roomImages[room.type]} 
                  alt={`Chambre ${room.type}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                      room.status === 'libre'
                        ? 'bg-green-500/90 text-white'
                        : 'bg-red-500/90 text-white'
                    }`}
                  >
                    {room.status.toUpperCase()}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center space-x-2">
                  {room.status === 'libre' ? (
                    <DoorOpen className="w-6 h-6 text-white drop-shadow-lg" />
                  ) : (
                    <DoorClosed className="w-6 h-6 text-white drop-shadow-lg" />
                  )}
                  <span className="text-2xl font-bold text-white drop-shadow-lg">
                    Chambre {room.number}
                  </span>
                </div>
              </div>

              <div className={`p-4 ${room.status === 'libre' ? 'bg-green-50' : 'bg-red-50'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Bed className="w-5 h-5 text-gray-600" />
                    <span className="font-semibold text-gray-900">{room.type}</span>
                  </div>
                  <span className="text-sm text-gray-600">Étage {room.floor}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Prix/nuit:</span>
                    <span className="font-bold text-indigo-600 text-lg">
                      {room.price.toLocaleString()} DZD
                    </span>
                  </div>
                  
                  {room.guest && (
                    <div className="pt-3 border-t border-gray-200">
                      <div className="flex items-center space-x-2 text-gray-700">
                        <User className="w-4 h-4" />
                        <span className="text-sm">{room.guest}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-2">
                  {room.status === 'libre' ? (
                    <button
                      onClick={() => handleReservation(room)}
                      className="btn-hover w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center space-x-2"
                    >
                      <Calendar className="w-5 h-5" />
                      <span>Réserver</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        console.log('🖱️ تم النقر على الزر!');
                        console.log('🖱️ الغرفة:', room.number);
                        checkoutRoom(room);
                      }}
                      className="btn-hover w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
                    >
                      Libérer la chambre
                    </button>
                  )}
                  
                  {room.status === 'libre' && (
                    <button
                      onClick={() => deleteRoom(room)}
                      className="btn-hover w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center space-x-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Supprimer</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de réservation */}
      {showReservation && selectedRoom && (
        <div className="modal-backdrop fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="modal-content bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Réservation - Chambre {selectedRoom.number}
                </h2>
                <button
                  onClick={() => setShowReservation(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={reservationData.name}
                      onChange={(e) => setReservationData({ ...reservationData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Entrez votre nom"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={reservationData.phone}
                      onChange={(e) => setReservationData({ ...reservationData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="0555 12 34 56"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={reservationData.email}
                      onChange={(e) => setReservationData({ ...reservationData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="email@exemple.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Arrivée *
                    </label>
                    <input
                      type="date"
                      value={reservationData.checkIn}
                      onChange={(e) => {
                        const nights = calculateNights(e.target.value, reservationData.checkOut);
                        setReservationData({ ...reservationData, checkIn: e.target.value, nights });
                      }}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Départ *
                    </label>
                    <input
                      type="date"
                      value={reservationData.checkOut}
                      onChange={(e) => {
                        const nights = calculateNights(reservationData.checkIn, e.target.value);
                        setReservationData({ ...reservationData, checkOut: e.target.value, nights });
                      }}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="bg-indigo-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Nombre de nuits:</span>
                    <span className="font-bold text-gray-900">{reservationData.nights}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Prix par nuit:</span>
                    <span className="font-semibold text-gray-900">
                      {selectedRoom.price.toLocaleString()} DZD
                    </span>
                  </div>
                  
                  {activePromotion && (
                    <div className="my-3 p-3 bg-green-100 rounded-lg border-2 border-green-400">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Gift className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-semibold text-green-800">{activePromotion.title}</span>
                        </div>
                        <span className="text-lg font-bold text-green-600">-{activePromotion.discount}%</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">الخصم:</span>
                        <span className="font-semibold text-red-600">
                          -{((selectedRoom.price * activePromotion.discount / 100) * reservationData.nights).toLocaleString()} DZD
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <div className="pt-2 border-t border-indigo-200">
                    {activePromotion && (
                      <div className="flex justify-between items-center mb-2 text-sm text-gray-500 line-through">
                        <span>السعر الأصلي:</span>
                        <span>{(selectedRoom.price * reservationData.nights).toLocaleString()} DZD</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900">Total:</span>
                      <span className="text-2xl font-bold text-indigo-600">
                        {calculateDiscountedPrice(selectedRoom.price, reservationData.nights).toLocaleString()} DZD
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={proceedToPayment}
                  className="btn-hover w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center space-x-2"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Procéder au paiement</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'ajout de chambre */}
      {showAddRoom && (
        <div className="modal-backdrop fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="modal-content bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Ajouter une chambre</h2>
                <button
                  onClick={() => setShowAddRoom(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numéro de chambre *
                  </label>
                  <input
                    type="text"
                    value={newRoomData.number}
                    onChange={(e) => setNewRoomData({ ...newRoomData, number: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 104, 204, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de chambre *
                  </label>
                  <select
                    value={newRoomData.type}
                    onChange={(e) => {
                      const type = e.target.value;
                      let price = 5000;
                      if (type === 'Double') price = 8000;
                      if (type === 'Suite') price = 15000;
                      setNewRoomData({ ...newRoomData, type, price });
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Simple">Simple</option>
                    <option value="Double">Double</option>
                    <option value="Suite">Suite</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix par nuit (DZD) *
                  </label>
                  <input
                    type="number"
                    value={newRoomData.price}
                    onChange={(e) => setNewRoomData({ ...newRoomData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="0"
                    step="1000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Étage *
                  </label>
                  <input
                    type="number"
                    value={newRoomData.floor}
                    onChange={(e) => setNewRoomData({ ...newRoomData, floor: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    max="10"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-700 mb-2">Aperçu:</div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Chambre:</span>
                      <span className="font-semibold">{newRoomData.number || '---'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-semibold">{newRoomData.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prix:</span>
                      <span className="font-semibold">{parseInt(newRoomData.price).toLocaleString()} DZD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Étage:</span>
                      <span className="font-semibold">{newRoomData.floor}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={addNewRoom}
                  className="btn-hover w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Ajouter la chambre</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de paiement */}
      {showPayment && selectedRoom && (
        <div className="modal-backdrop fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="modal-content bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Paiement</h2>
                <button
                  onClick={() => {
                    setShowPayment(false);
                    setShowReservation(true);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 mb-6 text-white">
                <div className="text-sm mb-2">Montant à payer</div>
                <div className="text-3xl font-bold">
                  {(selectedRoom.price * reservationData.nights).toLocaleString()} DZD
                </div>
                <div className="text-sm mt-2 opacity-90">
                  {reservationData.nights} nuit(s) - Chambre {selectedRoom.number}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numéro de carte
                  </label>
                  <input
                    type="text"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom sur la carte
                  </label>
                  <input
                    type="text"
                    value={paymentData.cardName}
                    onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="NOM PRENOM"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date d'expiration
                    </label>
                    <input
                      type="text"
                      value={paymentData.expiryDate}
                      onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="MM/AA"
                      maxLength="5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="123"
                      maxLength="3"
                    />
                  </div>
                </div>

                <button
                  onClick={confirmPayment}
                  className="btn-hover w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  Confirmer le paiement
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal العروض والخصومات */}
      {showPromotions && (
        <div className="modal-backdrop fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="modal-content bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <Gift className="w-8 h-8 text-pink-500" />
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">العروض والخصومات</h2>
                    <p className="text-sm text-gray-600">Special Offers & Promotions</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPromotions(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {activePromotion && (
                <div className="mb-6 p-4 bg-green-50 border-2 border-green-400 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-800">
                      العرض النشط: {activePromotion.title} - خصم {activePromotion.discount}%
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {promotions.map((promo) => (
                  <div
                    key={promo.id}
                    className={`relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                      activePromotion?.id === promo.id ? 'ring-4 ring-green-400' : ''
                    }`}
                  >
                    {/* Header avec gradient */}
                    <div className={`bg-gradient-to-r ${promo.color} p-6 text-white`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-5xl">{promo.icon}</span>
                        <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                          <div className="flex items-center space-x-1">
                            <Percent className="w-5 h-5" />
                            <span className="text-2xl font-bold">{promo.discount}%</span>
                          </div>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-1">{promo.title}</h3>
                      <p className="text-sm opacity-90">{promo.titleEn}</p>
                    </div>

                    {/* Body */}
                    <div className="p-6 bg-white">
                      <p className="text-gray-700 mb-4 text-right">{promo.description}</p>
                      <p className="text-gray-500 text-sm mb-4">{promo.descriptionEn}</p>
                      
                      <div className="flex items-center justify-between mb-4 pb-4 border-b">
                        <div>
                          <span className="text-xs text-gray-500">كود الخصم:</span>
                          <div className="flex items-center space-x-2 mt-1">
                            <Tag className="w-4 h-4 text-indigo-600" />
                            <code className="bg-gray-100 px-3 py-1 rounded font-mono font-bold text-indigo-600">
                              {promo.code}
                            </code>
                          </div>
                        </div>
                        <div className="text-left">
                          <span className="text-xs text-gray-500">صالح حتى:</span>
                          <p className="text-sm font-semibold text-gray-700 mt-1">
                            {new Date(promo.validUntil).toLocaleDateString('ar-DZ')}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => applyPromotion(promo)}
                        className={`btn-hover w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                          activePromotion?.id === promo.id
                            ? 'bg-green-600 text-white'
                            : 'bg-gradient-to-r ' + promo.color + ' text-white hover:shadow-lg'
                        }`}
                      >
                        {activePromotion?.id === promo.id ? '✓ العرض مفعّل' : 'تطبيق العرض'}
                      </button>
                    </div>

                    {activePromotion?.id === promo.id && (
                      <div className="absolute top-4 left-4">
                        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                          <Sparkles className="w-3 h-3" />
                          <span>نشط</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700 text-center">
                  💡 <strong>ملاحظة:</strong> سيتم تطبيق الخصم تلقائياً عند الحجز
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* رسالة الترحيب مع الموسيقى */}
      {showWelcome && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 max-w-md mx-4 text-center animate-fadeIn">
            <div className="mb-6">
              <Music className="w-16 h-16 text-indigo-600 mx-auto animate-bounce-slow" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              مرحباً بكم في Hotel AZ
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Welcome to Hotel AZ
            </p>
            <p className="text-sm text-gray-500 mb-4">
              استمتع بتجربة فريدة في إدارة الفندق
            </p>
            <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-center justify-center space-x-2 text-blue-700 mb-2">
                <Sparkles className="w-6 h-6" />
                <span className="text-base font-bold">✨ جاهز للاستخدام</span>
              </div>
              <p className="text-sm text-gray-700 text-center">
                جميع الميزات تعمل بشكل احترافي
              </p>
              <p className="text-xs text-gray-600 text-center mt-2">
                نظام إدارة فندقي متكامل
              </p>
            </div>
            <button
              onClick={() => {
                setShowWelcome(false);
              }}
              className="mt-6 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              ✨ ابدأ التصفح
            </button>
          </div>
        </div>
      )}
        </div>
      )}
      </div>
    </div>
  );
}

export default App;
