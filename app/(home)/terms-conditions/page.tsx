'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

function TermsConditions() {
  return (
    <div>
      {/*////  Section 1 ////*/}
      <div className="relative mb-10">
        <Image
          src="/investmentimage22.jpg"
          sizes="100vw"
          className="h-full w-full object-cover absolute z-0"
          width={0}
          height={0}
          alt="paragon"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0" />
        <div className="flex w-full justify-center">
          <div className="customContainer relative z-10">
            <div className="flex flex-col z-20 min-h-[45vh] justify-center px-[15px]">
              <div className="text-white md:text-[55px] text-[28px] font-bold mb-[8px]">
                Terms & Conditions
              </div>
              <div className="flex items-center">
                <Link
                  href={'/'}
                  className="text-[var(--customColor)] text-[20px] mb-[3px] mr-1"
                >
                  HOME <span className="text-yellow-400">/</span>
                </Link>
                <div className="text-[var(--customColor)] text-[20px]">
                  T & C
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*//// Section 2////*/}
      <div className="flex lg:py-[70px] justify-center bg-[var(--backgroundColor)] px-[15px]">
        <div className="customContainer">
          <div className="grid md:grid-cols-2 gap-[65px] mb-[65px]">
            <div className="flex flex-col">
              <div className="text-[var(--secondaryTextColor)] text-[15px] font-semibold mb-[25px]">
                SECTION 1
              </div>
              <div className="text text-[var(--customColor)] text-[35px] mb-[25px] font-semibold">
                Website Terms
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                By agreeing to these Terms of Service, you represent that you
                are at least the age of majority in your state or province of
                residence, or that you are the age of majority in your state or
                province of residence and you have given us your consent to
                allow any of your minor dependents to use this site.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                You may not use our products for any illegal or unauthorized
                purpose nor may you, in the use of the Service, violate any laws
                in your jurisdiction (including but not limited to copyright
                laws).
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                You must not transmit any worms or viruses or any code of a
                destructive nature.
              </div>
              <div className="text-[var(--secondaryTextColor)]">
                A breach or violation of any of the Terms will result in an
                immediate termination of your Services.
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-[var(--secondaryTextColor)] text-[15px] font-semibold mb-[25px]">
                SECTION 2
              </div>
              <div className="text text-[var(--customColor)] text-[35px] mb-[25px] font-semibold">
                General Conditions
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                We reserve the right to refuse service to anyone for any reason
                at any time
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                You understand that your content (not including credit card
                information), may be transferred unencrypted and involve
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                (a) transmissions over various networks; and
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                (b) changes to conform and adapt to technical requirements of
                connecting networks or devices. Credit card information is
                always encrypted during transfer over networks.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                You agree not to reproduce, duplicate, copy, sell, resell or
                exploit any portion of the Service, use of the Service, or
                access to the Service or any contact on the website through
                which the service is provided, without express written
                permission by us.
              </div>
              <div className="text-[var(--secondaryTextColor)]">
                The headings used in this agreement are included for convenience
                only and will not limit or otherwise affect these Terms.
              </div>
            </div>
          </div>
          {/* <div className="grid grid-cols-2 gap-[65px] mb-[65px]">
            <div className="flex flex-col">
              <div className="text-[var(--secondaryTextColor)] text-[15px] font-semibold mb-[25px]">
                SECTION 3
              </div>
              <div className="text text-[var(--customColor)] text-[35px] mb-[25px] font-semibold">
                Products of Services (If Applicable)
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                We are not responsible if information made available on this
                site is not accurate, complete or current. The material on this
                site is provided for general information only and should not be
                relied upon or used as the sole basis for making decisions
                without consulting primary, more accurate, more complete or more
                timely sources of information. Any reliance on the material on
                this site is at your own risk.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                This site may contain certain historical information. Historical
                information, necessarily, is not current and is provided for
                your reference only. We reserve the right to modify the contents
                of this site at any time, but we have no obligation to update
                any information on our site. You agree that it is your
                responsibility to monitor changes to our site.
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-[var(--secondaryTextColor)] text-[15px] font-semibold mb-[25px]">
                SECTION 4
              </div>
              <div className="text text-[var(--customColor)] text-[35px] mb-[25px] font-semibold leading-[45px]">
                Modification To The Service And Prices
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                Prices for our products are subject to change without notice.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                We reserve the right at any time to modify or discontinue the
                Service (or any part or content thereof) without notice at any
                time.
              </div>
              <div className="text-[var(--secondaryTextColor)]">
                We shall not be liable to you or to any third-party for any
                modification, price change, suspension or discontinuance of the
                Service
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[65px] mb-[65px]">
            <div className="flex flex-col">
              <div className="text-[var(--secondaryTextColor)] text-[15px] font-semibold mb-[25px]">
                SECTION 5
              </div>
              <div className="text text-[var(--customColor)] text-[35px] mb-[25px] font-semibold leading-[45px]">
                Accuracy Of Billing Account Information
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                We reserve the right to refuse any order you place with us. We
                may, in our sole discretion, limit or cancel quantities
                purchased per person, per household or per order. These
                restrictions may include orders placed by or under the same
                customer account, the same credit card, and/or orders that use
                the same billing and/or shipping address. In the event that we
                make a change to or cancel an order, we may attempt to notify
                you by contacting the e-mail and/or billing address/phone number
                provided at the time the order was made. We reserve the right to
                limit or prohibit orders that, in our sole judgment, appear to
                be placed by dealers, resellers or distributors.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                You agree to provide current, complete and accurate purchase and
                account information for all purchases made at our store. You
                agree to promptly update your account and other information,
                including your email address and credit card numbers and
                expiration dates, so that we can complete your transactions and
                contact you as needed.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                For more detail, please review our Returns Policy.
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-[var(--secondaryTextColor)] text-[15px] font-semibold mb-[25px]">
                SECTION 6
              </div>
              <div className="text text-[var(--customColor)] text-[35px] mb-[25px] font-semibold">
                Optional Tools
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                We may provide you with access to third-party tools over which
                we neither monitor nor have any control nor input.
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                You acknowledge and agree that we provide access to such tools
                ”as is” and “as available” without any warranties,
                representations or conditions of any kind and without any
                endorsement. We shall have no liability whatsoever arising from
                or relating to your use of optional third-party tools..
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-3">
                Any use by you of optional tools offered through the site is
                entirely at your own risk and discretion and you should ensure
                that you are familiar with and approve of the terms on which
                tools are provided by the relevant third-party provider(s).
              </div>
              <div className="text-[var(--secondaryTextColor)]">
                We may also, in the future, offer new services and/or features
                through the website (including, the release of new tools and
                resources). Such new features and/or services shall also be
                subject to these Terms of Service.
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default TermsConditions
