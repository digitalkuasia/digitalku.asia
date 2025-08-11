import React from "react";
import SiteLayout from "../../Layouts/SiteLayout";
import {
  CheckCircleIcon,
  InformationCircleIcon,
} from "@heroicons/react/20/solid";
import ReactMarkdown from "react-markdown";
import termsAndCondition from "./terms-and-conditions.md?raw";

const IndexTermsAndCondition = () => {
  return (
    <>
      <SiteLayout>
        <div className="px-6 py-32 lg:px-8">
          <div className="text-black bg-white markdown-body dark:text-gray-200 dark:bg-gray-900">
            <ReactMarkdown>{termsAndCondition}</ReactMarkdown>
          </div>
          <div className="max-w-3xl mx-auto text-gray-300 text-base/7">
            <p className="font-semibold text-indigo-600 text-base/7">
              Introducing
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-gray-100 text-pretty sm:text-5xl">
              JavaScript for beginners
            </h1>
            <p className="mt-6 text-xl/8">
              Aliquet nec orci mattis amet quisque ullamcorper neque, nibh sem.
              At arcu, sit dui mi, nibh dui, diam eget aliquam. Quisque id at
              vitae feugiat egestas ac. Diam nulla orci at in viverra
              scelerisque eget. Eleifend egestas fringilla sapien.
            </p>
            <div className="max-w-2xl mt-10 text-gray-200">
              <p>
                Faucibus commodo massa rhoncus, volutpat. Dignissim sed eget
                risus enim. Mattis mauris semper sed amet vitae sed turpis id.
                Id dolor praesent donec est. Odio penatibus risus viverra tellus
                varius sit neque erat velit. Faucibus commodo massa rhoncus,
                volutpat. Dignissim sed eget risus enim. Mattis mauris semper
                sed amet vitae sed turpis id.
              </p>
              <ul role="list" className="max-w-xl mt-8 space-y-8 text-gray-200">
                <li className="flex gap-x-3">
                  <CheckCircleIcon
                    aria-hidden="true"
                    className="flex-none mt-1 text-indigo-600 size-5"
                  />
                  <span>
                    <strong className="font-semibold text-gray-100">
                      Data types.
                    </strong>{" "}
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Maiores impedit perferendis suscipit eaque, iste dolor
                    cupiditate blanditiis ratione.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <CheckCircleIcon
                    aria-hidden="true"
                    className="flex-none mt-1 text-indigo-600 size-5"
                  />
                  <span>
                    <strong className="font-semibold text-gray-100">
                      Loops.
                    </strong>{" "}
                    Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure
                    qui lorem cupidatat commodo.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <CheckCircleIcon
                    aria-hidden="true"
                    className="flex-none mt-1 text-indigo-600 size-5"
                  />
                  <span>
                    <strong className="font-semibold text-gray-100">
                      Events.
                    </strong>{" "}
                    Ac tincidunt sapien vehicula erat auctor pellentesque
                    rhoncus. Et magna sit morbi lobortis.
                  </span>
                </li>
              </ul>
              <p className="mt-8">
                Et vitae blandit facilisi magna lacus commodo. Vitae sapien duis
                odio id et. Id blandit molestie auctor fermentum dignissim.
                Lacus diam tincidunt ac cursus in vel. Mauris varius vulputate
                et ultrices hac adipiscing egestas. Iaculis convallis ac tempor
                et ut. Ac lorem vel integer orci.
              </p>
              <h2 className="mt-16 text-3xl font-semibold tracking-tight text-gray-100 text-pretty">
                From beginner to expert in 3 hours
              </h2>
              <p className="mt-6">
                Id orci tellus laoreet id ac. Dolor, aenean leo, ac etiam
                consequat in. Convallis arcu ipsum urna nibh. Pharetra, euismod
                vitae interdum mauris enim, consequat vulputate nibh. Maecenas
                pellentesque id sed tellus mauris, ultrices mauris. Tincidunt
                enim cursus ridiculus mi. Pellentesque nam sed nullam sed diam
                turpis ipsum eu a sed convallis diam.
              </p>
              <figure className="mt-10 border-l border-indigo-600 pl-9">
                <blockquote className="font-semibold text-gray-100">
                  <p>
                    "Vel ultricies morbi odio facilisi ultrices accumsan donec
                    lacus purus. Lectus nibh ullamcorper ac dictum justo in
                    euismod. Risus aenean ut elit massa. In amet aliquet eget
                    cras. Sem volutpat enim tristique."
                  </p>
                </blockquote>
                <figcaption className="flex mt-6 gap-x-4">
                  <img
                    alt=""
                    src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    className="flex-none rounded-full size-6 bg-gray-50"
                  />
                  <div className="text-sm/6">
                    <strong className="font-semibold text-gray-100">
                      Maria Hill
                    </strong>{" "}
                    – Marketing Manager
                  </div>
                </figcaption>
              </figure>
              <p className="mt-10">
                Faucibus commodo massa rhoncus, volutpat. Dignissim sed eget
                risus enim. Mattis mauris semper sed amet vitae sed turpis id.
                Id dolor praesent donec est. Odio penatibus risus viverra tellus
                varius sit neque erat velit.
              </p>
            </div>
            <figure className="mt-16">
              <img
                alt=""
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&w=1310&h=873&q=80&facepad=3"
                className="object-cover aspect-video rounded-xl bg-gray-50"
              />
              <figcaption className="flex mt-4 text-gray-500 gap-x-2 text-sm/6">
                <InformationCircleIcon
                  aria-hidden="true"
                  className="mt-0.5 size-5 flex-none text-gray-300"
                />
                Faucibus commodo massa rhoncus, volutpat.
              </figcaption>
            </figure>
            <div className="max-w-2xl mt-16 text-gray-200">
              <h2 className="text-3xl font-semibold tracking-tight text-gray-100 text-pretty">
                Everything you need to get up and running
              </h2>
              <p className="mt-6">
                Purus morbi dignissim senectus mattis adipiscing. Amet, massa
                quam varius orci dapibus volutpat cras. In amet eu ridiculus leo
                sodales cursus tristique. Tincidunt sed tempus ut viverra
                ridiculus non molestie. Gravida quis fringilla amet eget dui
                tempor dignissim. Facilisis auctor venenatis varius nunc, congue
                erat ac. Cras fermentum convallis quam.
              </p>
              <p className="mt-8">
                Faucibus commodo massa rhoncus, volutpat. Dignissim sed eget
                risus enim. Mattis mauris semper sed amet vitae sed turpis id.
                Id dolor praesent donec est. Odio penatibus risus viverra tellus
                varius sit neque erat velit.
              </p>
            </div>
          </div>
        </div>
      </SiteLayout>
    </>
  );
};

export default IndexTermsAndCondition;
