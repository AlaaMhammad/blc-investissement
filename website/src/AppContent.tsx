import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Home, Calendar, User, ClipboardList, ArrowRight } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import type { ServiceType, Order, User as UserType } from './types';

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'birthday-party',
    date: '2026-02-25',
    time: '16:00',
    address: 'فيلا 25، حي النرجس، الرياض',
    status: 'pending',
    price: 1500,
    details: 'حفلة عيد ميلاد للأطفال - 8 سنوات',
    numberOfPeople: 20,
    tourDuration: '4 ساعات',
    pickupLocation: 'حي النرجس',
    specialRequests: 'ثيمة سوبر مان، كعكة شوكولاتة'
  },
  {
    id: '2',
    serviceType: 'tea-coffee-party',
    date: '2026-02-10',
    time: '14:00',
    address: 'شقة 304، حي الملقا، الرياض',
    status: 'completed',
    price: 1200,
    details: 'حفلة شاي عصرية لصديقات الأسرة',
    numberOfPeople: 15,
    tourDuration: '3 ساعات',
    pickupLocation: 'حي الملقا'
  },
  {
    id: '3',
    serviceType: 'family-celebration',
    date: '2026-02-28',
    time: '18:00',
    address: 'فيلا 12، حي الياسمين، جدة',
    status: 'pending',
    price: 1800,
    details: 'احتفال عائلي بمناسبة ذكرى زواج',
    numberOfPeople: 30,
    tourDuration: '5 ساعات',
    pickupLocation: 'حي الياسمين',
    specialRequests: 'ديكور رومانسي، موسيقى هادئة'
  },
  {
    id: '4',
    serviceType: 'kids-party',
    date: '2026-02-08',
    time: '15:30',
    address: 'شقة 201، طريق العليا، الرياض',
    status: 'completed',
    price: 1000,
    details: 'حفلة أطفال مع مهرج وألعاب',
    numberOfPeople: 12,
    tourDuration: '3 ساعات',
    pickupLocation: 'طريق العليا'
  },
  {
    id: '5',
    serviceType: 'graduation-party',
    date: '2026-03-05',
    time: '19:00',
    address: 'فيلا 8، حي الربوة، الخبر',
    status: 'in-progress',
    price: 2000,
    details: 'حفل تخرج من الجامعة',
    numberOfPeople: 40,
    tourDuration: '6 ساعات',
    pickupLocation: 'حي الربوة',
    specialRequests: 'جلسة تصوير احترافية، كعكة فخمة'
  },
  {
    id: '6',
    serviceType: 'birthday-party',
    date: '2026-01-28',
    time: '17:00',
    address: 'شقة 505، حي الفيحاء، الدمام',
    status: 'completed',
    price: 1600,
    details: 'عيد ميلاد للكبار - 30 سنة',
    numberOfPeople: 25,
    tourDuration: '5 ساعات',
    pickupLocation: 'حي الفيحاء'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@blcinvestissement.shop';

export default function AppContent() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: UserType) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: UserType) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: UserType) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <div>
        {/* Back to Website Button */}
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => navigate('/')}
            className="bg-white text-[#f702c6] border-2 border-[#f702c6] px-4 py-2 rounded-2xl font-bold hover:bg-[#f702c6] hover:text-white transition-all shadow-lg flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            العودة للموقع
          </button>
        </div>
        
        <LoginScreen 
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => {
            setPreviousScreen('home');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('home');
            setCurrentScreen('terms');
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white" dir="rtl">
      {/* Back to Website Button - Only when logged in */}
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={() => navigate('/')}
          className="bg-white text-[#f702c6] border-2 border-[#f702c6] px-4 py-2 rounded-2xl font-bold hover:bg-[#f702c6] hover:text-white transition-all shadow-lg flex items-center gap-2"
        >
          <ArrowRight className="w-4 h-4" />
          الموقع
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-gray-800"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 max-w-md mx-auto shadow-2xl z-50">
        <div className="flex justify-around py-2">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-[#f702c6] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <Home className={`w-6 h-6 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                الرئيسية
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-[#f702c6] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <ClipboardList className={`w-6 h-6 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                حجز خدمة
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-[#f702c6] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <Calendar className={`w-6 h-6 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                حجوزاتي
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-[#f702c6] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <User className={`w-6 h-6 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                حسابي
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}