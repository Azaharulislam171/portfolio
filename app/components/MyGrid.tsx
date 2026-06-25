import React from 'react'
import { BentoGrid, BentoGridItem } from './ui/bento-grid'
import Image from 'next/image';
import { IconBoxAlignRightFilled } from '@tabler/icons-react';

const MyGrid = () => {
    const leftLists = ["Java", "NextJS", "Typescript"];
    const rightLists = ["Django", "Firebase", "GraphQL","Tableau"];
    const centerLists = ["R", "Node.JS", "Docker"];

    const  TechStack = () => {


        return (
            <>
            <div className="p-2 flex flex-col xl:flex-row gap-2 content-start md:content-end">
              {/* Text Section */}
              <div className="flex flex-col flex-grow z-30 items-start justify-center overflow-visible text-left">
                <h1 className="text-sm  text-gray-400">Constantly improving</h1>
                <h1 className="text-4xl md:text-4xl lg:text-7xl max-w-[75vw] overflow-hidden whitespace-nowrap text-ellipsis text-gray-400">
                 Tech Stack
                </h1>
              </div>

              <div className='gap-4 flex flex-row justify-end items-start'>
              <div className="flex flex-col gap-1 md:gap-3 lg:gap-8">
                {leftLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50
                    lg:opacity-100 rounded-lg text-center bg-slate-200 dark:bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
                <span className="lg:py-4 lg:px-3 py-4 px-3 rounded-lg text-center bg-slate-200 dark:bg-[#10132E]"></span>
              </div>
                {/* right Lists */}
              <div className="flex flex-col gap-1  lg:gap-8 ">
                {rightLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50
                    lg:opacity-100 rounded-lg text-center bg-slate-200 dark:bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              {/* center Lists */}
              <div className="flex flex-col gap-1 md:gap-3 lg:gap-8">
                <span className="lg:py-4 lg:px-3 py-4 px-3 rounded-lg text-center bg-slate-200 dark:bg-[#10132E]"></span>
                {centerLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50
                    lg:opacity-100 rounded-lg text-center bg-slate-200 dark:bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              </div>

              {/* Left Lists */}

            </div>
          </>

        );
      };

      // Shared skeleton — every skill card uses these exact same Tailwind classes.
      // Only the data (image, bullet points, tool buttons) changes between cards.
      type SkeletonContent = {
        img: string;
        imgWidth: number;
        imgHeight: number;
        alt: string;
        bullets: string[];
        tools: string[];
      };

      const Skeleton = ({ img, imgWidth, imgHeight, alt, bullets, tools }: SkeletonContent) => {
        return (
          <div className="flex h-full min-w-full items-start justify-center rounded-lg dark:border">
            <div className="w-full max-w-xl bg-white/20 dark:bg-black/95 backdrop-blur-md dark:backdrop-blur-none border border-white/20 dark:border-none rounded-lg shadow-xl p-2">
              <Image
                src={img}
                width={imgWidth}
                height={imgHeight}
                alt={alt}
                className="w-full h-auto rounded-sm"
              />
              <ul className="list-disc list-inside p-1">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="flex flex-wrap">
                {tools.map((tool) => (
                  <button
                    key={tool}
                    className="text-sm m-1 px-1 py-1 text-blue-400 rounded-lg hover:border-2 hover:border-blue-400"
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      };

      const SkeletonUX = () => (
        <Skeleton
          img="/asset/asset_ux@4x.png"
          imgWidth={600}
          imgHeight={300}
          alt="UX research skills"
          bullets={[
            "Experience with research design and methodology.",
            "Proficiency in survey design and conducting user interviews.",
            "Knowledge of quantitative analysis, including OLS regression.",
            "Familiarity with affinity diagramming for data organization.",
            "Expertise in creating personas and mapping user journeys.",
            "Ability to present insights effectively through data storytelling.",
          ]}
          tools={["Qualtrics", "IBM SPSS", "Overleaf", "Notion"]}
        />
      );

      const SkeletonWeb = () => (
        <Skeleton
          img="/asset/asset_web@4x.png"
          imgWidth={600}
          imgHeight={400}
          alt="Web development skills"
          bullets={[
            "Experience with Next.js and Django for full-stack web development.",
            "Proficiency in Git for version control and collaborative development.",
            "Familiarity with MySQL and Firebase for database management and real-time applications.",
            "Knowledge of Docker for containerized deployments and scalable applications.",
            "Understanding of cloud platforms like Vercel, AWS, or Google Cloud for hosting and deployment.",
          ]}
          tools={["NextJS", "Tailwind CSS", "Firebase", "Django"]}
        />
      );

      const SkeletonGoal = () => (
        <Skeleton
          img="/asset/asset_goals@4x.png"
          imgWidth={600}
          imgHeight={300}
          alt="AI & ML goals"
          bullets={[
            "Build and fine-tune large language models (LLMs) using transformers.",
            "Improve feature engineering techniques for better model performance.",
            "Optimize and deploy machine learning models using MLOps practices.",
            "Develop generative AI models for text and image generation.",
            "Enhance deep learning skills with advanced architectures like GANs and diffusion models.",
          ]}
          tools={["Hugging Face", "TensorFlow", "PyTorch", "FastAPI"]}
        />
      );



      const SkeletonCurrentProject=()=>{
        return(
        <>

<div className='flex items-center justify-center  h-full rounded-md bg-gradient-to-r from-pink-500 to-violet-500 '>
    <div className='bg-slate-200/30 dark:bg-black/10 shadow-xl   backdrop-blur-sm rounded-xl border-white/20 py-16 mt-16'>
      <p className=' text-center  backdrop-blur-7xl p-4'>Creating a quiz application for practicing  <strong> CS concepts</strong> with Firebase</p>

    </div>
  </div>

        </>);
      };





  return (
    <div className=''>

  <BentoGrid>
  <BentoGridItem
    header={<SkeletonUX/>}
    className="custom-class"
  />
  <BentoGridItem
    header={<SkeletonWeb/>}
    className="custom-class"
  />
  <BentoGridItem
    header={<SkeletonGoal/>}
    className="custom-class"
  />

  <BentoGridItem
    header= {< TechStack />}
    className="md:col-span-2  bg-white-linear dark:bg-black dark:border  rounded-xl bg-blend-overlay"
  />


  <BentoGridItem
    header={<SkeletonCurrentProject/>}
    title="Currently working on"
    icon={<IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500"  />}
    className="dark:border  rounded-xl bg-blend-overlay p-4 shadow-xl ">

    </BentoGridItem>

</BentoGrid>

    </div>
  )
}

export default MyGrid
