'use client';

import { SignOutButton } from '@clerk/nextjs';
import { useToast } from './ui/use-toast';
import { useDispatch } from 'react-redux';
import { logoutUser } from '@/features/user/userSlice'
import Link from 'next/link';

function SignOutLink() {
  const { toast } = useToast();
  const dispatch = useDispatch();

  const handleLogout = () => {
    toast({ description: 'Logout Successful' });
    dispatch(logoutUser());
  };
  return (
    <SignOutButton>
      <button className="w-full text-left" onClick={handleLogout}>
        Logout
      </button>
    </SignOutButton>
  );
}
export default SignOutLink;