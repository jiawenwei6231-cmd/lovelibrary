import Image from 'next/image';

export default function Testimonial() {
  const reviews = [
    {
      text: "这个书单的书目描绘了很多有意思的爱情场景，不管是平淡岁月酿造的陪伴，还是狂风骤雨中爱的勇气，都令我备受感触。",
      name: "Lindsay",
      title: "Student",
      avatar: "/images/Multiavatar-ATOOLBOX.NET.png"
    },
    {
      text: "如果爱情真的是一种冥冥之中的命中注定，而与我们的理性判断无关，那么我们怎么能保证一直深爱自己的伴侣呢？我怀着这样的疑问浏览这个书单，希望能够找到答案......",
      name: "墨客",
      title: "Student",
      avatar: "/images/Multiavatar-29607a4a475e871b2a56.png"
    },
    {
      text: "面对现在网上对‘单身狗’的抵触，我心中却产生了这样的疑问：爱情真的是必要的吗？它会对我们的人生产生多大的影响？但在看到杨绛与钱钟书相濡与沫的一生后，我改变了我的观点.....",
      name: "雨泽",
      title: "Student",
      avatar: "/images/Multiavatar-886d8c969b0453f40b0a.png"
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">读者评价</h2>
          <div className="w-24 h-1 bg-rose-200 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 relative">
              <div className="text-rose-200 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              </div>
              <p className="text-stone-600 mb-8 italic text-justify leading-relaxed min-h-[120px]">
                {review.text}
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-rose-50 border border-stone-200">
                  <Image src={review.avatar} alt={review.name} fill className="object-cover p-1" />
                </div>
                <div>
                  <h5 className="font-bold text-stone-900">{review.name}</h5>
                  <span className="text-xs text-rose-500 uppercase tracking-wider font-bold">{review.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}