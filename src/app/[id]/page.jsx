import React from 'react'
import DetailComponent from '../_components/DetailComponent';

export default async function DetailPage({ params }) {
  const { id } = await params;

  const res = await fetch(`http://localhost:3000/api/users/${id}`, {
    cache: "no-store",
  });

  const student = await res.json();

  return (
    <div>
      <DetailComponent student={student.data} />
    </div>
  );
}
