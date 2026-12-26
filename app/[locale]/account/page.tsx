import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { connection } from 'next/server';

async function Session() {
  return <p>{(await cookies()).get('session')?.value ?? 'Guest'}</p>;
}

async function Balance() {
  await connection();
  return <p>{Math.random()}</p>;
}

export default function Account() {
  return (
    <Suspense fallback={<p>Loading</p>}>
      <Session />
      <Suspense fallback={<p>Loading</p>}>
        <Balance />
      </Suspense>
    </Suspense>
  );
}
