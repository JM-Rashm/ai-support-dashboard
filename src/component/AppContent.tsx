
import { AnimatePresence, motion } from 'motion/react';
import { useAppSelector } from '../hooks/appHook';
import SignIn from '../features/auth/SignIn';
import SignUp from '../features/auth/SignUp';
import ResetPassword from '../features/auth/ResetPassword';

function AppContent() {
  const { isAuthenticated, currentScreen } = useAppSelector((state) => state.auth);

  return (
    <AnimatePresence mode="wait">
      {isAuthenticated ? (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full min-h-screen"
        >
          //dashboard content goes here
        </motion.div>
      ) : (
        <motion.div
          key="auth"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full min-h-screen flex flex-col justify-center items-center p-4 relative overflow-hidden"
        >
          {/* Ambient Glowing Orbs */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/10 blur-[110px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-sky-500/5 blur-[110px]" />
          </div>

          <AnimatePresence mode="wait">
            {currentScreen === 'signin' && <SignIn key="signin" />}
            {currentScreen === 'signup' && <SignUp key="signup" />}
            {currentScreen === 'forgot' && <ResetPassword key="forgot" />}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AppContent;