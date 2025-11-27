import React from 'react'
import Container from './Container'
import { footerLinks } from '../Constants'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className="bg-bgLight py-5">
      <Container className="py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {footerLinks.map((item) => (
          <div key={item?._id}>
            <h3 className="text-DarkBlue/90 text-lg font-semibold mb-3">
              {item?.title}
            </h3>

            <div className="flex flex-col gap-0.5">
              {item?.listItem?.map((list) =>
                list?.listData?.map((data, index) => (
                  <Link
                    href={`/${data.link}`}
                    key={`${data.name}-${index}`}
                    className="py-1 text-accent font-medium hover:text-orange hoverEffect"
                  >
                    {data.name}
                  </Link>
                ))
              )}
            </div>

          </div>
        ))}
      </Container>
    </div>
  )
}

export default Footer
