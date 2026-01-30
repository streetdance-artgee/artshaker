"use client";

import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4" onClick={onClose}>
      <div 
        className="bg-navy p-10 rounded-2xl border border-orange max-w-2xl w-full relative transform transition-all duration-300 ease-out scale-95 opacity-0 animate-slide-in-up"
        onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
      >
        <button 
          className="absolute top-5 right-6 text-gray-400 text-3xl font-bold leading-none hover:text-white transition-colors"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-orange text-3xl font-bold mb-5">Jump over the boundaries, ART SHAKER</h2>
        <div className="text-secondary-gray text-lg leading-relaxed space-y-4">
          <p>"혼자서는 완성할 수 없는 동작이 있습니다."</p>
          <p>스트릿 댄스 장르인 락킹(Locking)에는 'Hand Shake'라는 동작이 있습니다. 댄서 혼자서는 결코 완성할 수 없으며, 타인과 손을 맞잡아야만 비로소 완성되는 이 동작은 예술가(Artist)와 기획자(Art Director)의 관계를 가장 잘 보여줍니다.</p> 
          <p>서로가 서로에게 너무나 필요한 공생 관계임에도 불구하고, 우리는 그동안 각자의 영역에 머무르며 만남에 어려움을 겪어왔습니다. ART SHAKER는 바로 이 지점에서 시작되었습니다.</p>
          <p>우리는 독립적인 물방울처럼 흩어져 있는 개성 있는 아티스트들을 하나의 흐름으로 모으고, 기획자와의 'Hand Shake(악수/협업)'를 통해 경계를 넘어서는 새로운 예술을 창조하고자 합니다.</p> 
          <p>신뢰(Trust)를 기반으로 만나고, 개성(Individuality)이 섞이며 만들어내는 새로운 파동.</p>
          <p>지금, 아트쉐이커에서 당신의 예술을 완성할 파트너와 악수하세요.</p>
        </div>
      </div>
    </div>
  );
}
