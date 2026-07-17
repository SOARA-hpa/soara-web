"use client";

import React, { useState } from "react";
import Image from "next/image";
import contentData from "../../data/content.json";
import { useLanguage } from "../../contexts/LanguageContext";

const members = [
  {
    name: "入山輝大",
    englishName: "Terumasa Iriyama",
    school: "開成高等学校",
    grade: "3年",
    position: "代表",
    image: "/images/people/iriyama_new.png",
    introduction:
      "一度は断たれた鳥人間コンテストに出るという夢を諦めきれず、SOARAを立ち上げました。各地から集った同じ夢を目指す仲間と共に、琵琶湖を目指し邁進しています。",
  },
  {
    name: "清水駿",
    englishName: "Shun Shimizu",
    school: "-",
    grade: "1年",
    position: "副代表 | IT | 製作",
    image: "/images/people/Shimizu.jpg",
    introduction: "ワクワクするものが好きです。小学校の時からずっと興味を持っていた、「空を飛ぶこと」に関われるとワクワクしてこのチームに入りました。このプロジェクトを成功させるため、尽力したいと思います。",
  },
  {
    name: "高橋知志",
    englishName: "Kazushi Takahashi",
    school: "渋谷教育学園渋谷高等学校",
    grade: "2年",
    position: "副代表 | マーケティング班長",
    image: "/images/people/Takahashi.JPG",
    introduction:
      "多分メンバーの中で一番入った経緯が謎の人間です。交わった道を最後まで歩ききった先に見える景色を求めています。この道を琵琶湖まで繋いで見せます。",
  },
  {
    name: "服部裕斗",
    englishName: "Yuto Hattori",
    school: "大阪大学",
    grade: "大学1年",
    position: "パイロット",
    image: "/images/people/YHattori.png",
    introduction:
      "高校生ではないですが、チームで完成させた機体の性能を最大まで引き出せるよう頑張ります。",
  },
  {
    name: "中嶋幹",
    englishName: "Motoki Nakajima",
    school: "St.Paul's School",
    grade: "11th Grade",
    position: "共同設計主任",
    image: "/images/people/nakajima.jpg",
    introduction:
      "現在は学業のためアメリカに滞在していますが、リモートで積極的に設計班長として機体設計を主導しています。幼い頃からエンジニアリングに深い情熱を持っており、ソフトウェアとハードウェアが組み合わさって複雑な問題を解決する仕組みに魅了されてきました。",
  },
  {
    name: "菊池嶺志",
    englishName: "Reishi Kikuchi",
    school: "慶應義塾大学",
    grade: "大学1年",
    position: "プロダクトマネージャー | 共同設計主任",
    image: "/images/people/Kikuchi.jpg",
    introduction:
      "大学進学後に滑空機製造を考えていたところでこのプロジェクトを知り、即断で飛び入り参加しました。航空機の操縦やシミュレーションに関してはある程度の実践知がある一方、工学は形だけ知っている状態なので、ここで創りながら学んでいきたいです。",
  },
  {
    name: "矢野文翔マシュー",
    englishName: "Matthew Yano",
    school: "ドルトン東京学園高等部",
    grade: "3年",
    position: "コックピット班長",
    image: "/images/people/Yano.png",
    introduction: "趣味は運動やスポーツだが、幼いころからものづくりは楽しいと思えた。そんな楽しいを深掘るために、僕はSOARAに参加した。",
  },
  {
    name: "和田悠希",
    englishName: "Yuki Wada",
    school: "開成高等学校",
    grade: "2年",
    position: "主翼班長",
    image: "/images/people/wada-new.JPG",
    introduction: "中学生の時に見た鳥人間コンテストに憧れてチームに入りました。",
  },
  {
    name: "服部明人",
    englishName: "Akito Hattori",
    school: "青稜高等学校",
    grade: "3年",
    position: "制御班長 | コックピット副班長",
    image: "/images/people/hattori.jpg",
    introduction:
      "設計とデザインの両方に関心があり、「考えたものを実際に形にする」ことを大切にしています。3D CADを用いた設計や、3Dプリンター・レーザー加工による制作を通して、構造面とデザイン面の両立を学んできました。SOARAでは、機体設計の一部やグラフィック制作を担当し、チームの挑戦を支える存在でありたいと考えています。",
  },
  {
    name: "越智玲斗",
    englishName: "Reito Ochi",
    school: "広尾学園高等学校",
    grade: "3年",
    position: "IT班長 | マーケティング副班長",
    image: "/images/people/ochi-aura.jpg",
    altImage: "/images/people/Ochi.jpeg",
    introduction:
      "I do IT related stuff such as creating AIs and competitive programming as a hobby. I also love to play/create games, and do a little bit of basketball.",
  },
  {
    name: "野村恭平",
    englishName: "Kyohei Nomura",
    school: "山口県立山口高等学校",
    grade: "3年",
    position: "ブランディングマネージャー",
    image: "/images/people/Nomura.jpg",
    introduction: "この度デザインで関わらせていただいております、野村恭平と申します。活動場所から遠く離れた地域からの参加とはなっておりますが、できるだけ貢献し、様々なことをプロジェクトメンバーから学んでゆきたいです。",
  },
  {
    name: "Kurimogo",
    englishName: "Kurimogo",
    school: "日本大学",
    grade: "大学1年",
    position: "経理",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "片岡穣",
    englishName: "Jo Kataoka",
    school: "筑波大学附属駒場高等学校",
    grade: "3年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "鈴木雄智",
    englishName: "Takemasa Suzuki",
    school: "筑波大学附属駒場高等学校",
    grade: "3年",
    position: "製作",
    image: "/images/people/suzuki-new.png",
    introduction: "",
  },
  {
    name: "浅岡晃成",
    englishName: "Kosei Asaoka",
    school: "開成高等学校",
    grade: "3年",
    position: "製作",
    image: "/images/people/Asaoka.png",
    introduction: "小さい時から歴史の授業が好きで、そこから現代史、第二次世界大戦、ミリタリーと流れ、その流れでプラモ作りを趣味としていまして、それが今のポジションに繋がっています。",
  },
  {
    name: "Shawn Lian",
    englishName: "Shawn Lian",
    school: "Seven Lakes Highschool",
    grade: "11th Grade",
    position: "設計",
    image: "/images/people/Shawn.png",
    introduction:
      "当两位天才相遇时，他们必须结合彼此的想法，像志同道合的人一样，通过克服挑战取得进步，才能获得回报。在前往琵琶湖的旅途中，我们结识了许多新朋友，我们的团队将真正诠释「鸟人」的真谛。",
  },
  {
    name: "Yuna",
    englishName: "Yuna",
    school: "神戸市立工業高等専門学校",
    grade: "2年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "Daniel Kosukhin",
    englishName: "Daniel Kosukhin",
    school: "Great Neck South Highschool",
    grade: "11th Grade",
    position: "ソフトウェア",
    image: "/images/people/danny.jpg",
    introduction: "I'm Daniel Kosukhin, a passionate web developer and programmer looking for an internship related to unmanned vehicle systems or robotics software development. I specialize in FIRST Robotics as a lead programmer and pioneer in the creation of websites at our local website development club. I worked on autonomous systems and electrical components throughout the years, as well as personal portfolios focused on mechatronics. Looking forward to working with Soara in the future!",
  },
  {
    name: "河野恒星",
    englishName: "Kosei Kono",
    school: "広尾学園高等学校",
    grade: "3年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "Kosuke Nakatani",
    englishName: "Kosuke Nakatani",
    school: "American School in Japan",
    grade: "10th Grade",
    position: "設計",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "小宮山史恩",
    englishName: "Shion Komiyama",
    school: "かえつ有明高等学校",
    grade: "3年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "小泉奏介",
    englishName: "Sosuke Koizumi",
    school: "慶應義塾高等学校",
    grade: "3年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "山崎巧磨",
    englishName: "Takuma Yamazaki",
    school: "神奈川県立柏陽高等学校",
    grade: "3年",
    position: "マーケティング",
    image: "/images/unknown.png",
    introduction: "主に天文学に興味があります。このようなプロジェクトに参加するのは初めてですが、微力ながら尽力させていただきます。",
  },
  {
    name: "古川貫太",
    englishName: "Kanta Furukawa",
    school: "広尾学園高等学校",
    grade: "2年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "小澤諒太郎",
    englishName: "Ryotaro Ozawa",
    school: "広尾学園高等学校",
    grade: "2年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "佐野詞悠",
    englishName: "Shiyu Sano",
    school: "広尾学園高等学校",
    grade: "2年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "益田晋次",
    englishName: "Shinji Masuda",
    school: "早稲田大学",
    grade: "大学1年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "",
  },
  {
    name: "黒木陽太朗",
    englishName: "Yotaro Kurogi",
    school: "宮崎大宮高校",
    grade: "2年",
    position: "広報 | 資金調達",
    image: "/images/people/kurogi.jpeg",
    introduction: "この鳥人間コンテストという自分にとって憧れの存在だったところに挑戦しているグループに魅了され、遠い宮崎から参加を決意いたしました。経験は乏しいですが、自分にできることを精一杯頑張ろうと思います。",
  },
  {
    name: "仙波大和",
    englishName: "Yamato Senba",
    school: "S高等学校",
    grade: "2年",
    position: "製作 | IT | 経理・庶務",
    image: "/images/unknown.png",
    introduction: "ふとしたことから縁が繋がり参加しました、参加したからには全力を尽くします。鳥人間コンテスト出場チームに関われて嬉しいです",
  },
  {
    name: "片陸人",
    englishName: "Rikuto Kata",
    school: "東京電機大学高等学校",
    grade: "1年",
    position: "製作",
    image: "/images/unknown.png",
    introduction: "実績や得意分野は特にありませんが、プレゼンなどが得意です。航空学に興味があり、将来はそのような道を考えてます。また、物作りが好きで細かい作業が得意です。チームの力になれるように頑張りたいと思っています。",
  },
  {
    name: "渡辺尚哉",
    englishName: "Naoya Watanabe",
    school: "ドルトン東京学園高等部",
    grade: "2年",
    position: "製作",
    image: "/images/people/Watanabe.jpg",
    introduction: "ものづくりや設計に興味があり、これまで電気自動車の設計や製作に取り組んできました。まだ経験は多くありませんが、とりあえず手を動かすということを大切にしながら学んでいます。軽量化や構造といった要素に関心があり、基礎から着実に理解を深めていきたいと考えています。SOARAでは、チームの一員としてできることを増やしながら、機体作りに貢献できればと思います。",
  },
];

const MembersPage = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);

  return (
    <div className="relative flex flex-col px-6 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 soara-grid pointer-events-none" aria-hidden />
      <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-10">
        <header className="space-y-3 rounded-3xl bg-panel/90 p-8 shadow-soara ring-1 ring-line">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
            Members
          </p>
          <h1 className="text-4xl font-bold text-ink sm:text-5xl">
            {L(
              "多様な背景が一つの翼になる",
              "Different backgrounds, one wing"
            )}
          </h1>
          <p className="text-lg text-ink-2">
            {L(
              `東京・山口・海外まで、${contentData.meta?.schools ?? 13}校から集まった${contentData.meta?.members ?? 21}名。役割も専門も異なる仲間が、同じ目標に向かって動いています。`,
              `${contentData.meta?.members ?? 21} members from ${contentData.meta?.schools ?? 13} schools across Tokyo, Yamaguchi, and overseas. Different roles, one shared goal.`
            )}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => {
            const displayImage =
              hoveredMember === member.name && member.altImage
                ? member.altImage
                : member.image;
            const displayName = language === "en" ? member.englishName : member.name;
            const subName = language === "en" ? member.name : member.englishName;
            return (
            <div
              key={member.name}
              className="flex h-full flex-col rounded-2xl bg-panel p-6 shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg"
              onMouseEnter={() => setHoveredMember(member.name)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              <div className="mb-4 flex justify-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl ring-2 ring-sky/25">
                  <Image
                    src={displayImage}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-semibold text-sky">
                  {member.position}
                </span>
              </div>
              <h2 className="mt-3 text-center text-2xl font-bold text-ink">
                {displayName}
              </h2>
              <p className="text-center text-sm text-ink-3">
                {subName}
              </p>
              <div className="mt-3 text-center text-sm text-ink-2">
                <p>{member.school}</p>
                <p>{member.grade}</p>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-2">
                {member.introduction}
              </p>
            </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-sky/10 via-panel to-well p-8 shadow-soara ring-1 ring-[#369bff]/25">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                Recruiting
              </p>
              <h3 className="text-2xl font-bold text-ink">
                {L(
                  "ものづくりに挑みたい仲間を募集中",
                  "We’re recruiting makers"
                )}
              </h3>
              <p className="text-base text-ink-2">
                {L(
                  "設計・製作・電装・マーケティング・映像など、専門を問わず参画できます。",
                  "Join across design, fabrication, electronics, marketing, media, and more."
                )}
              </p>
            </div>
            <a
              href="/contacts"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0050a7] px-5 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
            >
              {L("加入・見学のご相談はこちらから", "Inquiries to join or visit")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembersPage;
