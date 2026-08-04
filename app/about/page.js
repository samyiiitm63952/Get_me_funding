import React from "react";
import Link from "next/link";

export const metadata = {
  title: 'About | Get Me A Funding',
  description: 'Learn about Get Me A Funding — a crowdfunding platform helping creators receive direct support from their fans.',
};

const About = () => {
  return (
    <div className="text-white">

      {/* Hero */}

      <section className="min-h-[70vh] flex items-center justify-center border-b border-white/10">

        <div className="container mx-auto px-6">

          <div className="text-center max-w-4xl mx-auto">

            <img
              src="/tea.gif"
              className="w-28 mx-auto mb-8"
              alt=""
            />

            <h1 className="text-6xl font-bold">

              About

              <span className="text-purple-400">

                {" "}Get Me A Funding

              </span>

            </h1>

            <p className="mt-8 text-xl text-gray-300 leading-9">

              Every creator has a dream.
              Every dream deserves support.

              <br />

              Get Me A Funding is a crowdfunding platform that allows
              fans to directly support the creators they love with a
              simple cup of chai.

            </p>

            <div className="flex justify-center gap-4 mt-10">

              <Link
                href="/login"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 rounded-lg hover:scale-105 transition"
              >
                Start Funding
              </Link>

              <Link
                href="/"
                className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition"
              >
                Back Home
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Mission */}

      <section className="container mx-auto px-6 py-24">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div>

            <img
              src="/group.gif"
              className="w-80 mx-auto"
              alt=""
            />

          </div>

          <div>

            <h2 className="text-4xl font-bold">

              Our Mission

            </h2>

            <p className="mt-6 text-gray-300 leading-8">

              We believe creators should spend more time creating
              and less time worrying about money.

            </p>

            <p className="mt-5 text-gray-400 leading-8">

              Whether you're a YouTuber,
              Open Source Developer,
              Designer,
              Artist,
              Musician,
              Writer,
              or Student —

              your audience should be able to support you instantly.

            </p>

            <div className="mt-8">

              <button className="bg-purple-600 px-5 py-3 rounded-lg hover:bg-purple-700">

                Join Community

              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Why Choose */}

      <section className="border-y border-white/10 py-24">

        <div className="container mx-auto px-6">

          <h2 className="text-center text-5xl font-bold">

            Why

            <span className="text-purple-400">

              {" "}Choose Us?

            </span>

          </h2>

          <p className="text-center text-gray-400 mt-5">

            Everything creators need under one roof.

          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-20">

            <div className="bg-[#111827] rounded-xl p-8 border border-white/10 hover:border-purple-500 transition">

              <img
                src="/coin.gif"
                className="w-20 mx-auto"
                alt=""
              />

              <h3 className="text-2xl font-bold text-center mt-6">

                Fast Funding

              </h3>

              <p className="text-gray-400 text-center mt-4">

                Receive support instantly from your audience
                with secure online payments.

              </p>

            </div>

            <div className="bg-[#111827] rounded-xl p-8 border border-white/10 hover:border-purple-500 transition">

              <img
                src="/group.gif"
                className="w-20 mx-auto"
                alt=""
              />

              <h3 className="text-2xl font-bold text-center mt-6">

                Strong Community

              </h3>

              <p className="text-gray-400 text-center mt-4">

                Build stronger relationships with people
                who truly believe in your work.

              </p>

            </div>

            <div className="bg-[#111827] rounded-xl p-8 border border-white/10 hover:border-purple-500 transition">

              <img
                src="/man.gif"
                className="w-20 mx-auto"
                alt=""
              />

              <h3 className="text-2xl font-bold text-center mt-6">

                Creator First

              </h3>

              <p className="text-gray-400 text-center mt-4">

                We focus on helping creators grow
                while keeping the experience simple.

              </p>

            </div>

          </div>

        </div>

      </section>
            {/* How It Works */}

      <section className="container mx-auto px-6 py-28">

        <div className="text-center">

          <h2 className="text-5xl font-bold">

            How It

            <span className="text-purple-400">

              {" "}Works

            </span>

          </h2>

          <p className="text-gray-400 mt-5">

            Four simple steps to turn your supporters into contributors.

          </p>

        </div>

        <div className="grid md:grid-cols-4 gap-10 mt-20">

          <div className="text-center group">

            <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center text-4xl font-bold mx-auto group-hover:scale-110 transition">

              1

            </div>

            <img
              src="/man.gif"
              className="w-16 mx-auto mt-6"
            />

            <h3 className="text-2xl font-semibold mt-5">

              Create Profile

            </h3>

            <p className="text-gray-400 mt-3">

              Sign up and personalize your funding page in just a few minutes.

            </p>

          </div>

          <div className="text-center group">

            <div className="w-24 h-24 rounded-full bg-pink-600 flex items-center justify-center text-4xl font-bold mx-auto group-hover:scale-110 transition">

              2

            </div>

            <img
              src="/group.gif"
              className="w-16 mx-auto mt-6"
            />

            <h3 className="text-2xl font-semibold mt-5">

              Share Link

            </h3>

            <p className="text-gray-400 mt-3">

              Share your page with followers on YouTube, GitHub, Instagram or X.

            </p>

          </div>

          <div className="text-center group">

            <div className="w-24 h-24 rounded-full bg-yellow-500 flex items-center justify-center text-4xl font-bold mx-auto group-hover:scale-110 transition">

              3

            </div>

            <img
              src="/coin.gif"
              className="w-16 mx-auto mt-6"
            />

            <h3 className="text-2xl font-semibold mt-5">

              Receive Support

            </h3>

            <p className="text-gray-400 mt-3">

              Fans contribute securely by buying you a chai whenever they appreciate your work.

            </p>

          </div>

          <div className="text-center group">

            <div className="w-24 h-24 rounded-full bg-green-600 flex items-center justify-center text-4xl font-bold mx-auto group-hover:scale-110 transition">

              4

            </div>

            <img
              src="/tea.gif"
              className="w-16 mx-auto mt-6"
            />

            <h3 className="text-2xl font-semibold mt-5">

              Keep Creating

            </h3>

            <p className="text-gray-400 mt-3">

              Focus on creating amazing content while your community keeps supporting you.

            </p>

          </div>

        </div>

      </section>


      {/* Statistics */}

      <section className="border-y border-white/10">

        <div className="container mx-auto px-6 py-24">

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-[#111827] rounded-xl p-8 text-center hover:scale-105 transition">

              <h2 className="text-5xl font-bold text-purple-400">

                15K+

              </h2>

              <p className="mt-4 text-gray-400">

                Active Creators

              </p>

            </div>

            <div className="bg-[#111827] rounded-xl p-8 text-center hover:scale-105 transition">

              <h2 className="text-5xl font-bold text-pink-400">

                500K+

              </h2>

              <p className="mt-4 text-gray-400">

                Supporters

              </p>

            </div>

            <div className="bg-[#111827] rounded-xl p-8 text-center hover:scale-105 transition">

              <h2 className="text-5xl font-bold text-yellow-400">

                ₹10Cr+

              </h2>

              <p className="mt-4 text-gray-400">

                Funds Raised

              </p>

            </div>

            <div className="bg-[#111827] rounded-xl p-8 text-center hover:scale-105 transition">

              <h2 className="text-5xl font-bold text-green-400">

                40+

              </h2>

              <p className="mt-4 text-gray-400">

                Countries

              </p>

            </div>

          </div>

        </div>

      </section>



      {/* Why Creators Love Us */}

      <section className="container mx-auto px-6 py-28">

        <div className="text-center">

          <h2 className="text-5xl font-bold">

            Loved by

            <span className="text-purple-400">

              {" "}Creators

            </span>

          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-10 mt-20">

          <div className="bg-[#111827] rounded-2xl p-10 border border-white/10">

            <h3 className="text-3xl font-bold">

              Why Creators Choose Us

            </h3>

            <ul className="mt-8 space-y-5 text-gray-300">

              <li>✅ Fast and secure payments</li>

              <li>✅ Zero complicated setup</li>

              <li>✅ Personalized funding page</li>

              <li>✅ Build long-term supporters</li>

              <li>✅ Focus only on your creativity</li>

            </ul>

          </div>

          <div className="bg-[#111827] rounded-2xl p-10 border border-white/10">

            <h3 className="text-3xl font-bold">

              Why Fans Love It

            </h3>

            <ul className="mt-8 space-y-5 text-gray-300">

              <li>❤️ Directly support creators</li>

              <li>❤️ Safe & trusted payments</li>

              <li>❤️ Become part of their journey</li>

              <li>❤️ Exclusive rewards & recognition</li>

              <li>❤️ Encourage amazing projects</li>

            </ul>

          </div>

        </div>

      </section>
            {/* Testimonials */}

      <section className="border-y border-white/10 py-24">

        <div className="container mx-auto px-6">

          <div className="text-center">

            <h2 className="text-5xl font-bold">

              What Our

              <span className="text-purple-400">

                {" "}Creators Say

              </span>

            </h2>

            <p className="text-gray-400 mt-5">

              Loved by creators from every field.

            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">

            <div className="bg-[#111827] rounded-2xl border border-white/10 p-8 hover:border-purple-500 transition">

              <img
                src="/man.gif"
                className="w-20 mx-auto rounded-full"
                alt=""
              />

              <p className="text-gray-300 mt-6 text-center">

                "Within two weeks I received enough support to
                purchase better recording equipment for my YouTube
                channel."

              </p>

              <h3 className="text-center mt-6 font-bold">

                Rahul Sharma

              </h3>

              <p className="text-center text-gray-400">

                YouTuber

              </p>

            </div>

            <div className="bg-[#111827] rounded-2xl border border-white/10 p-8 hover:border-purple-500 transition">

              <img
                src="/group.gif"
                className="w-20 mx-auto rounded-full"
                alt=""
              />

              <p className="text-gray-300 mt-6 text-center">

                "My open source contributors started supporting my
                work every month. This platform is incredibly simple."

              </p>

              <h3 className="text-center mt-6 font-bold">

                Priya Singh

              </h3>

              <p className="text-center text-gray-400">

                Open Source Developer

              </p>

            </div>

            <div className="bg-[#111827] rounded-2xl border border-white/10 p-8 hover:border-purple-500 transition">

              <img
                src="/coin.gif"
                className="w-20 mx-auto rounded-full"
                alt=""
              />

              <p className="text-gray-300 mt-6 text-center">

                "Finally a platform where my audience can support me
                directly without unnecessary complications."

              </p>

              <h3 className="text-center mt-6 font-bold">

                Aman Verma

              </h3>

              <p className="text-center text-gray-400">

                Designer

              </p>

            </div>

          </div>

        </div>

      </section>



      {/* FAQ */}

      <section className="container mx-auto px-6 py-28">

        <div className="text-center">

          <h2 className="text-5xl font-bold">

            Frequently Asked

            <span className="text-purple-400">

              {" "}Questions

            </span>

          </h2>

        </div>

        <div className="max-w-4xl mx-auto mt-16 space-y-6">

          <div className="bg-[#111827] p-6 rounded-xl border border-white/10">

            <h3 className="font-bold text-xl">

              Is Get Me A Funding free?

            </h3>

            <p className="text-gray-400 mt-3">

              Yes. Creating an account is completely free.

            </p>

          </div>

          <div className="bg-[#111827] p-6 rounded-xl border border-white/10">

            <h3 className="font-bold text-xl">

              Who can receive funding?

            </h3>

            <p className="text-gray-400 mt-3">

              Anyone creating valuable content including developers,
              artists, writers, musicians and students.

            </p>

          </div>

          <div className="bg-[#111827] p-6 rounded-xl border border-white/10">

            <h3 className="font-bold text-xl">

              Are payments secure?

            </h3>

            <p className="text-gray-400 mt-3">

              Absolutely. All payments are processed securely through
              trusted payment gateways.

            </p>

          </div>

        </div>

      </section>



      {/* CTA */}

      <section className="container mx-auto px-6 pb-28">

        <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-700 rounded-3xl p-16 text-center shadow-2xl">

          <img
            src="/tea.gif"
            className="w-24 mx-auto"
            alt=""
          />

          <h2 className="text-5xl font-bold mt-8">

            Ready To Start Your Journey?

          </h2>

          <p className="text-lg mt-6 text-gray-200 max-w-2xl mx-auto">

            Join thousands of creators who are already building
            stronger communities and receiving support from their fans.

          </p>

          <div className="mt-10">

            <Link
              href="/login"
              className="bg-white text-purple-700 font-bold px-8 py-4 rounded-xl hover:scale-105 transition inline-block"
            >

              Create Your Page

            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default About;