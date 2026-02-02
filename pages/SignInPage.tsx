import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Eye, EyeOff, Phone, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { useAuth } from '../components/AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <g className="transition-opacity group-hover:opacity-0">
      <path
        d="M117.6 61.3636364c0-4.2545455-.381818-8.3454546-1.090909-12.2727273H60V72.3h32.2909091c-1.3909091 7.5-5.6181818 13.8545455-11.9727273 18.1090909v15.0545451h19.3909091C111.0545455 95.0181818 117.6 79.6363636 117.6 61.3636364z"
        fill="#4285F4"
      />
      <path
        d="M60 120c16.2 0 29.7818182-5.3727273 39.7090909-14.5363636L80.3181818 90.4090909C74.9454545 94.0090909 68.0727273 96.1363636 60 96.1363636 44.3727273 96.1363636 31.1454545 85.5818182 26.4272727 71.4H6.3818182v15.5454545C16.2545455 106.554545 36.5454545 120 60 120z"
        fill="#34A853"
      />
      <path
        d="M26.4272727 71.4C25.2272727 67.8 24.5454545 63.9545455 24.5454545 60c0-3.9545455.6818182-7.8 1.8818182-11.4V33.0545455H6.3818182C2.3181818 41.1545455 0 50.3181818 0 60s2.3181818 18.8454545 6.3818182 26.9454545L26.4272727 71.4z"
        fill="#FBBC05"
      />
      <path
        d="M60 23.8636364c8.8090909 0 16.7181818 3.0272727 22.9363636 8.9727273L100.145455 15.6272727C89.7545455 5.9454545 76.1727273 0 60 0 36.5454545 0 16.2545455 13.4454545 6.3818182 33.0545455L26.4272727 48.6C31.1454545 34.4181818 44.3727273 23.8636364 60 23.8636364z"
        fill="#EA4335"
      />
    </g>
    <g className="opacity-0 transition-opacity group-hover:opacity-100">
      <path
        d="M117.6 61.3636364c0-4.2545455-.381818-8.3454546-1.090909-12.2727273H60V72.3h32.2909091c-1.3909091 7.5-5.6181818 13.8545455-11.9727273 18.1090909v15.0545451h19.3909091C111.0545455 95.0181818 117.6 79.6363636 117.6 61.3636364z"
        fill="#FFFFFF"
      />
      <path
        d="M60 120c16.2 0 29.7818182-5.3727273 39.7090909-14.5363636L80.3181818 90.4090909C74.9454545 94.0090909 68.0727273 96.1363636 60 96.1363636 44.3727273 96.1363636 31.1454545 85.5818182 26.4272727 71.4H6.3818182v15.5454545C16.2545455 106.554545 36.5454545 120 60 120z"
        fill="#FFFFFF"
      />
      <path
        d="M26.4272727 71.4C25.2272727 67.8 24.5454545 63.9545455 24.5454545 60c0-3.9545455.6818182-7.8 1.8818182-11.4V33.0545455H6.3818182C2.3181818 41.1545455 0 50.3181818 0 60s2.3181818 18.8454545 6.3818182 26.9454545L26.4272727 71.4z"
        fill="#FFFFFF"
      />
      <path
        d="M60 23.8636364c8.8090909 0 16.7181818 3.0272727 22.9363636 8.9727273L100.145455 15.6272727C89.7545455 5.9454545 76.1727273 0 60 0 36.5454545 0 16.2545455 13.4454545 6.3818182 33.0545455L26.4272727 48.6C31.1454545 34.4181818 44.3727273 23.8636364 60 23.8636364z"
        fill="#FFFFFF"
      />
    </g>
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 14222 14222" className={className} aria-hidden="true">
    <path
      d="M9879 9167l315 -2056 -1972 0 0 -1334c0,-562 275,-1111 1159,-1111l897 0 0 -1750c0,0 -814,-139 -1592,-139 -1624,0 -2686,984 -2686,2767l0 1567 -1806 0 0 2056 1806 0 0 4969c362,57 733,86 1111,86 378,0 749,-30 1111,-86l0 -4969 1657 0z"
      fill="currentColor"
    />
  </svg>
);

const GitHubIcon: React.FC<{
  className?: string;
  circleClassName?: string;
  markClassName?: string;
}> = ({
  className = 'w-6 h-6',
  circleClassName = 'fill-[#0F0F10]',
  markClassName = 'fill-white'
}) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <circle cx="60" cy="60" r="60" className={circleClassName} />
    <path
      d="M0 60c0 11.0416667 2.6875 21.0625 8.0625 30.0625 5.375 9.2916667 12.6666667 16.6041667 21.875 21.9375C39.1458333 117.333333 49.1666667 120 60 120c10.875 0 20.9375-2.666667 30.1875-8 9.25-5.375 16.53125-12.6770833 21.84375-21.90625C117.34375 80.8645833 120 70.8333333 120 60c0-11-2.666667-21.0625-8-30.1875C106.625 20.5625 99.3229167 13.28125 90.09375 7.96875 80.8645833 2.65625 70.8333333 0 60 0 48.9583333 0 38.9375 2.6875 29.9375 8.0625 20.6458333 13.4375 13.3333333 20.7291667 8 29.9375 2.6666667 39.1458333 0 49.1666667 0 60zM10 60c0-6.6666667 1.3125-13.1041667 3.9375-19.3125 2.625-6.2083333 6.2083333-11.5625 10.75-16.0625 4.5416667-4.5416667 9.8958333-8.1145833 16.0625-10.71875C46.9166667 11.3020833 53.3333333 10 60 10c6.6666667 0 13.1041667 1.3020833 19.3125 3.90625 6.2083333 2.6041667 11.5833333 6.1770833 16.125 10.71875 4.5 4.5 8.0520833 9.8541667 10.65625 16.0625C108.697917 46.8958333 110 53.3333333 110 60c0 7.1666667-1.46875 14-4.40625 20.5-2.9375 6.5-7.0625 12.1145833-12.375 16.84375C87.90625 102.072917 81.8333333 105.5 75 107.625V90c0-4.375-1.7916667-7.7916667-5.375-10.25C78.4166667 78.9583333 84.84375 76.7291667 88.90625 73.0625 92.96875 69.3958333 95 63.5833333 95 55.625c0-6.1666667-1.8958333-11.3541667-5.6875-15.5625.75-2.25 1.125-4.4166667 1.125-6.5 0-3.0833333-.7083333-5.9166667-2.125-8.5-2.7916667 0-5.2916667.4583333-7.5 1.375-2.2083333.9166667-4.9166667 2.5-8.125 4.75-3.875-.875-7.875-1.3125-12-1.3125-4.7083333 0-9.1041667.4791667-13.1875 1.4375-3.125-2.2916667-5.8229167-3.90625-8.09375-4.84375-2.2708333-.9375-4.84375-1.40625-7.71875-1.40625-1.375 2.625-2.0625 5.4583333-2.0625 8.5 0 2.1666667.3541667 4.3541667 1.0625 6.5625-3.7916667 4.0833333-5.6875 9.25-5.6875 15.5 0 7.9583333 2.0208333 13.75 6.0625 17.375 4.0416667 3.625 10.5208333 5.8541667 19.4375 6.6875-2.375 1.5833333-4.0208333 3.8958333-4.9375 6.9375-2.0416667.7083333-4.1666667 1.0625-6.375 1.0625-1.6666667 0-3.1041667-.375-4.3125-1.125-.375-.2083333-.71875-.4270833-1.03125-.65625-.3125-.2291667-.6354167-.5104167-.96875-.84375-.3333333-.3333333-.6041667-.59375-.8125-.78125-.2083333-.1875-.4791667-.5104167-.8125-.96875-.3333333-.4583333-.5520833-.75-.65625-.875-.1041667-.125-.3541667-.4583333-.75-1-.3958333-.5416667-.6145833-.8333333-.65625-.875-1.9583333-2.5833333-4.2916667-3.875-7-3.875-1.4583333 0-2.1875.3125-2.1875.9375 0 .25.3541667.6666667 1.0625 1.25 1.3333333 1.1666667 2.0416667 1.7916667 2.125 1.875 1 .7916667 1.5625 1.2916667 1.6875 1.5 1.2083333 1.5 2.125 3.1458333 2.75 4.9375 2.3333333 5.2083333 6.3333333 7.8125 12 7.8125.9166667 0 2.7083333-.2083333 5.375-.625v13.25c-6.8333333-2.125-12.90625-5.5520833-18.21875-10.28125-5.3125-4.7291667-9.4375-10.34375-12.375-16.84375C11.46875 74 10 67.1666667 10 60z"
      className={markClassName}
    />
  </svg>
);

const DiscordIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M20.317 4.3698a19.791 19.791 0 00-4.8851-1.5152.074.074 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.486 0-.1636-.3847-.4058-.8742-.6172-1.2495a.077.077 0 00-.0785-.037A19.7363 19.7363 0 003.678 4.3698a.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5797.0992 18.0578a.0824.0824 0 00.0312.0554 19.9 19.9 0 005.9937 3.0304.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.0765.0765 0 00-.0406-.1057 13.204 13.204 0 01-1.8721-.8921.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3684-.2914a.0743.0743 0 01.0776-.0104c3.9283 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0097c.1166.0991.2425.1981.3683.2914a.077.077 0 01-.0063.1276 12.782 12.782 0 01-1.8739.8914.0766.0766 0 00-.0399.1065c.3604.698.7719 1.3628 1.2259 1.9932a.0765.0765 0 00.0842.0283 19.876 19.876 0 006.0027-3.0304.077.077 0 00.0313-.0554c.5004-5.177-.8382-9.6739-3.5485-13.6604a.0612.0612 0 00-.0312-.0276zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9559-2.419 2.1569-2.419 1.2108 0 2.1757 1.0942 2.1568 2.419 0 1.3333-.9559 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9559-2.419 2.1569-2.419 1.2108 0 2.1757 1.0942 2.1568 2.419 0 1.3333-.9468 2.419-2.1568 2.419z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <Phone className={className} aria-hidden="true" />
);

type SocialButton = {
  label: string;
  Icon: React.ComponentType<any>;
  buttonHoverClass: string;
  iconProps: Record<string, string>;
  mobileButtonClass: string;
  mobileIconProps: Record<string, string>;
  provider?: 'google' | 'facebook' | 'github' | 'discord';
  action?: 'phone';
};

const getFlagEmoji = (regionCode: string) => {
  if (!/^[A-Z]{2}$/.test(regionCode)) return '';
  const offset = 0x1f1e6 - 'A'.charCodeAt(0);
  return regionCode
    .toUpperCase()
    .split('')
    .map((char) => String.fromCodePoint(offset + char.charCodeAt(0)))
    .join('');
};

const CALLING_CODE_TO_REGION: Record<string, string> = {
  '1': 'US',
  '7': 'RU',
  '20': 'EG',
  '27': 'ZA',
  '33': 'FR',
  '34': 'ES',
  '39': 'IT',
  '44': 'GB',
  '49': 'DE',
  '52': 'MX',
  '55': 'BR',
  '60': 'MY',
  '61': 'AU',
  '62': 'ID',
  '63': 'PH',
  '65': 'SG',
  '81': 'JP',
  '86': 'CN',
  '91': 'IN',
  '92': 'PK',
  '94': 'LK',
  '98': 'IR',
  '852': 'HK',
  '880': 'BD',
  '966': 'SA',
  '971': 'AE'
};

const getFlagFromCallingCode = (rawCode: string) => {
  const digits = rawCode.replace(/[^\d]/g, '');
  if (!digits) return '';
  const region = CALLING_CODE_TO_REGION[digits];
  return region ? getFlagEmoji(region) : '';
};

const socialButtons: SocialButton[] = [
  {
    label: 'Google',
    Icon: GoogleIcon,
    buttonHoverClass: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
    iconProps: { className: 'w-7 h-7' },
    mobileButtonClass: 'bg-white shadow-sm',
    mobileIconProps: { className: 'w-6 h-6' },
    provider: 'google' as const
  },
  {
    label: 'Facebook',
    Icon: FacebookIcon,
    buttonHoverClass: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
    iconProps: {
      className: 'w-7 h-7 text-[#1877F2] transition-colors group-hover:text-white'
    },
    mobileButtonClass: 'bg-[#1877F2]',
    mobileIconProps: { className: 'w-6 h-6 text-white' },
    provider: 'facebook' as const
  },
  {
    label: 'GitHub',
    Icon: GitHubIcon,
    buttonHoverClass: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
    iconProps: {
      className: 'w-7 h-7',
      circleClassName: 'fill-[#0F0F10] transition-colors group-hover:fill-transparent',
      markClassName: 'fill-white'
    },
    mobileButtonClass: 'bg-[#0F0F10]',
    mobileIconProps: {
      className: 'w-6 h-6',
      circleClassName: 'fill-transparent',
      markClassName: 'fill-white'
    },
    provider: 'github' as const
  },
  {
    label: 'Discord',
    Icon: DiscordIcon,
    buttonHoverClass: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
    iconProps: {
      className: 'w-7 h-7 text-[#5865F2] transition-colors group-hover:text-white'
    },
    mobileButtonClass: 'bg-[#5865F2]',
    mobileIconProps: { className: 'w-6 h-6 text-white' },
    provider: 'discord' as const
  },
  {
    label: 'Phone',
    Icon: PhoneIcon,
    buttonHoverClass: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
    iconProps: {
      className: 'w-7 h-7 text-text-primary transition-colors group-hover:text-white'
    },
    mobileButtonClass: 'bg-white shadow-sm',
    mobileIconProps: { className: 'w-6 h-6 text-text-primary' },
    action: 'phone' as const
  }
];

const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState('+880');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const [phoneStep, setPhoneStep] = useState<'request' | 'verify'>('request');
  const [showPhoneSignIn, setShowPhoneSignIn] = useState(false);
  const [isPhoneSubmitting, setIsPhoneSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isReady = Boolean(isSupabaseConfigured && supabase);
  const countryFlag = getFlagFromCallingCode(countryCode) || '🏳️';

  const formatPhoneForAuth = () => {
    const codeRaw = countryCode.trim();
    const numberRaw = phoneNumber.trim();
    if (!codeRaw || !numberRaw) return '';
    const code = codeRaw.startsWith('+') ? codeRaw : `+${codeRaw}`;
    const number = numberRaw.replace(/[^\d]/g, '');
    return number ? `${code}${number}` : '';
  };

  const verifyPasskeyIfRequired = async () => {
    if (!supabase) return false;
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) {
      setError(sessionError.message);
      return false;
    }
    if (!sessionData.session) {
      setError('Sign in first, then verify with your passkey.');
      return false;
    }
    const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assuranceError) {
      setError(assuranceError.message);
      return false;
    }
    if (assurance?.nextLevel !== 'aal2') return true;

    const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();
    if (factorsError) {
      setError(factorsError.message);
      return false;
    }
    const passkeyFactor = factors?.webauthn?.[0];
    if (!passkeyFactor) {
      setError('Passkey is required but no passkey is enrolled for this account.');
      return false;
    }

    setStatus('Verify your passkey to continue.');
    const { error: passkeyError } = await supabase.auth.mfa.webauthn.authenticate({
      factorId: passkeyFactor.id
    });
    if (passkeyError) {
      setError(passkeyError.message);
      return false;
    }
    return true;
  };

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [loading, user, navigate]);

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('');
    setError('');

    if (!isReady || !supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return;
    }

    setIsSubmitting(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: emailOrUsername.trim(),
      password
    });

    if (signInError) {
      setError(signInError.message);
    } else {
      const passkeyOk = await verifyPasskeyIfRequired();
      if (passkeyOk) {
        setStatus('Signed in successfully.');
        navigate('/dashboard', { replace: true });
      }
    }
    setIsSubmitting(false);
  };

  const handleSocialClick = async (button: (typeof socialButtons)[number]) => {
    setStatus('');
    setError('');

    if (button.action === 'phone') {
      setShowPhoneSignIn(true);
      return;
    }

    if (!isReady || !supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return;
    }

    if (button.provider) {
      setShowPhoneSignIn(false);
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: button.provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      });
      if (oauthError) {
        setError(oauthError.message);
      }
      return;
    }

    setError(`Unsupported sign-in option: ${button.label}`);
  };

  const handlePhoneCodeRequest = async () => {
    setStatus('');
    setError('');

    const fullPhone = formatPhoneForAuth();
    if (!fullPhone) {
      setError('Enter a country code and phone number, e.g. +880 and 1XXXXXXXXX.');
      return;
    }
    if (!isReady || !supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return;
    }

    setPhoneOtp('');
    setIsPhoneSubmitting(true);
    const { error: otpError } = await supabase.auth.signInWithOtp({
      phone: fullPhone
    });

    if (otpError) {
      setError(otpError.message);
    } else {
      setStatus('We sent a one-time code to your phone.');
      setPhoneStep('verify');
    }
    setIsPhoneSubmitting(false);
  };

  const handlePhoneVerify = async () => {
    setStatus('');
    setError('');

    const fullPhone = formatPhoneForAuth();
    if (!fullPhone || !phoneOtp.trim()) {
      setError('Enter the code we sent to your phone.');
      return;
    }
    if (!isReady || !supabase) {
      setError('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
      return;
    }

    setIsPhoneSubmitting(true);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      phone: fullPhone,
      token: phoneOtp.trim(),
      type: 'sms'
    });

    if (verifyError) {
      setError(verifyError.message);
      setIsPhoneSubmitting(false);
      return;
    }

    const passkeyOk = await verifyPasskeyIfRequired();
    if (passkeyOk) {
      setStatus('Signed in successfully.');
      navigate('/dashboard', { replace: true });
    }
    setIsPhoneSubmitting(false);
  };

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-28 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 left-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 right-10 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.2),transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Account</span>
            <BlurText
              text="Welcome back to The N8N BD."
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Sign in to track people ops, automate workflows, and keep every team aligned.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                'Secure SSO + SCIM',
                'Workspace analytics',
                'Custom automations',
                'Audit-ready controls'
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-text-secondary">
                  <CheckCircle size={16} className="text-accent-violet" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-text-primary">Sign in</h2>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
                Secure
              </span>
            </div>

            <div className="mt-6">
              <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-text-secondary">
                Sign in with
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 lg:hidden">
                {socialButtons.map((button) => (
                  <button
                    key={button.label}
                    type="button"
                    onClick={() => handleSocialClick(button)}
                    className={`group flex h-12 w-12 items-center justify-center rounded-full transition-transform hover:-translate-y-0.5 ${button.mobileButtonClass}`}
                  >
                    <button.Icon {...button.mobileIconProps} />
                  </button>
                ))}
              </div>
              <div className="mt-3 hidden gap-3 lg:grid lg:grid-cols-5">
                {socialButtons.map((button) => (
                  <button
                    key={button.label}
                    type="button"
                    onClick={() => handleSocialClick(button)}
                    className={`group w-full aspect-square rounded-2xl border border-gray-100 px-4 py-4 text-xs font-semibold text-text-primary transition-all hover:-translate-y-0.5 hover:shadow-sm ${button.buttonHoverClass}`}
                  >
                    <span className="flex flex-col items-center justify-center gap-2">
                      <span className="flex items-center justify-center transition-transform group-hover:scale-105">
                        <button.Icon {...button.iconProps} />
                      </span>
                      <span className="whitespace-nowrap text-[11px]">{button.label}</span>
                    </span>
                  </button>
                ))}
              </div>
              {showPhoneSignIn && (
                <div className="mt-4 rounded-2xl border border-gray-100 bg-[#F9F9F9] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-text-secondary">
                      Phone sign-in
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowPhoneSignIn(false);
                        setPhoneStep('request');
                        setPhoneOtp('');
                      }}
                      className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
                    >
                      Use email instead
                    </button>
                  </div>
                  <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Phone number
                    <div className="mt-2 grid grid-cols-[110px_1fr] gap-2">
                      <div
                        className={`flex flex-nowrap items-center gap-2 rounded-xl border border-gray-100 bg-white px-3 py-3 focus-within:ring-2 focus-within:ring-accent-violet/40 ${
                          phoneStep === 'verify' ? 'opacity-60' : ''
                        }`}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'nowrap' }}
                      >
                        <span
                          className="text-lg leading-none"
                          style={{ fontFamily: 'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif' }}
                          aria-hidden="true"
                        >
                          {countryFlag}
                        </span>
                        <input
                          type="tel"
                          placeholder="+880"
                          value={countryCode}
                          onChange={(event) => setCountryCode(event.target.value)}
                          disabled={phoneStep === 'verify'}
                          className="min-w-0 flex-1 bg-transparent text-sm text-text-primary focus:outline-none leading-none"
                        />
                      </div>
                      <input
                        type="tel"
                        placeholder="1XXXXXXXXX"
                        value={phoneNumber}
                        onChange={(event) => setPhoneNumber(event.target.value)}
                        disabled={phoneStep === 'verify'}
                        className="w-full rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40 disabled:opacity-60"
                      />
                    </div>
                  </label>
                  {phoneStep === 'verify' && (
                    <label className="mt-3 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                      Verification code
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Enter 6-digit code"
                        value={phoneOtp}
                        onChange={(event) => setPhoneOtp(event.target.value)}
                        className="mt-2 w-full rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                      />
                    </label>
                  )}
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={phoneStep === 'request' ? handlePhoneCodeRequest : handlePhoneVerify}
                      disabled={!isReady || isPhoneSubmitting}
                      className="flex-1 rounded-full bg-accent-violet px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all hover:shadow-glow disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {phoneStep === 'request' ? 'Send code' : 'Verify code'}
                    </button>
                    {phoneStep === 'verify' && (
                      <button
                        type="button"
                        onClick={handlePhoneCodeRequest}
                        disabled={!isReady || isPhoneSubmitting}
                        className="flex-1 rounded-full border border-gray-100 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-text-primary transition-colors hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        Resend code
                      </button>
                    )}
                  </div>
                  <div className="mt-3 text-[11px] text-text-secondary">
                    Use international format. Message rates may apply.
                  </div>
                </div>
              )}
            </div>

            <div className="my-6 flex items-center gap-3 text-[10px] text-text-secondary uppercase tracking-[0.3em]">
              <span className="flex-1 h-px bg-gray-100" />
              or
              <span className="flex-1 h-px bg-gray-100" />
            </div>

            <form className="space-y-4" onSubmit={handleSignIn}>
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Email/username
                <input
                  type="text"
                  placeholder="you@company.com or username"
                  value={emailOrUsername}
                  onChange={(event) => setEmailOrUsername(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Password
                <div className="relative mt-2">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 pr-12 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>

              <div className="flex items-center justify-between text-sm text-text-secondary">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-200" />
                  Remember me
                </label>
                <Link to="/forgot-password" className="text-text-primary hover:text-accent-violet transition-colors">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={!isReady || isSubmitting}
                className="w-full rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base py-3 hover:shadow-glow transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            {(status || error) && (
              <div className="mt-4 rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-3 text-sm">
                <span className={error ? 'text-[#C2410C]' : 'text-text-secondary'}>{error || status}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-text-secondary">
              <span>New to The N8N BD?</span>
              <Link to="/sign-up" className="text-text-primary hover:text-accent-violet transition-colors font-semibold">
                Create an account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">
              <Sparkles size={16} className="text-accent-violet" />
              Demo access
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Need a guided walkthrough first?</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              Book a live demo with our team to see The N8N BD in action before you sign in.
            </p>
          </div>
          <Link
            to="/book-demo"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors"
          >
            Book a demo
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SignInPage;
