"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, Download, Mail, Users, TrendingUp, Target, Award, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { AnimatePresence } from "framer-motion"

// 轮播组件
const Carousel = ({
  images,
  autoPlay = false,  // 默认关闭自动轮播
  interval = 5000,
}: {
  images: string[] | Array<{ src: string; alt: string }>
  autoPlay?: boolean
  interval?: number
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  // 移除自动轮播的 useEffect
  
  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg">
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div key={index} className="w-full h-full flex-shrink-0">
            <Image 
              src={typeof image === 'string' ? image : image.src || "/placeholder.svg"} 
              alt={typeof image === 'string' ? `Slide ${index + 1}` : image.alt} 
              fill 
              className="object-cover" 
            />
          </div>
        ))}
      </div>
    </div>
  )
}

// iPhone Frame Carousel Component
const IPhoneCarousel = ({
  images,
  autoPlay = true,
  interval = 5000,
}: {
  images: string[]
  autoPlay?: boolean
  interval?: number
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, interval)

    return () => clearInterval(timer)
  }, [autoPlay, interval, images.length])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* iPhone Frame */}
      <div className="relative bg-black rounded-[3rem] p-2 shadow-2xl">
        {/* iPhone Screen */}
        <div className="relative bg-white rounded-[2.5rem] overflow-hidden aspect-[9/19.5]">
          {/* Dynamic Island */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10"></div>

          {/* Screenshot Container */}
          <div className="relative w-full h-full overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out h-full"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full h-full flex-shrink-0 relative">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Screenshot ${index + 1}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-black rounded-full opacity-30"></div>
        </div>

        {/* Side Buttons */}
        <div className="absolute left-0 top-20 w-1 h-8 bg-gray-800 rounded-r-sm"></div>
        <div className="absolute left-0 top-32 w-1 h-12 bg-gray-800 rounded-r-sm"></div>
        <div className="absolute left-0 top-48 w-1 h-12 bg-gray-800 rounded-r-sm"></div>
        <div className="absolute right-0 top-28 w-1 h-16 bg-gray-800 rounded-l-sm"></div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors z-20"
        title="上一张图片"
        aria-label="上一张图片"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors z-20"
        title="下一张图片"
        aria-label="下一张图片"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicators */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? "bg-blue-500" : "bg-gray-400"
            }`}
            title={`切换到图片 ${index + 1}`}
            aria-label={`切换到图片 ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

// iOS风格文件夹画廊组件
const FolderGallery = ({
  images,
}: {
  images: Array<{ src: string; alt: string }>
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const folderRef = useRef<HTMLDivElement>(null)

  const folderVariants = {
    closed: { 
      scale: 1, 
      borderRadius: "1.5rem",
      height: "400px",
      width: "90%"
    },
    open: { 
      scale: 1.05, 
      borderRadius: "1.5rem",
      height: "450px",
      width: "90%"
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ 
      opacity: 1, 
      y: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.3,
        ease: "easeOut"
      }
    })
  }

  const handleFolderClick = () => {
    if (selectedImage !== null) return
    setIsOpen(!isOpen)
  }

  const handleImageClick = (index: number) => {
    if (!isOpen) return
    setSelectedImage(index)
  }

  const handleClose = () => {
    setSelectedImage(null)
  }

  return (
    <div className="relative flex justify-center items-center h-full">
      <motion.div
        ref={folderRef}
        className="bg-blue-900/30 backdrop-blur-md border border-white/20 overflow-hidden cursor-pointer shadow-xl"
        variants={folderVariants}
        animate={isOpen ? "open" : "closed"}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={handleFolderClick}
      >
        {!isOpen ? (
          <div className="relative h-full w-full flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <motion.div 
                className="text-white/80 text-lg font-medium bg-black/40 px-6 py-3 rounded-full backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                点击查看项目图片  
              </motion.div>
            </div>
            {/* 斜着排布三张图片 */}
            <div className="absolute inset-0 p-8">
              <div className="relative h-full w-full">
                {images.slice(0, 3).map((image, i) => (
                  <motion.div
                    key={i}
                    className="absolute shadow-xl rounded-xl overflow-hidden border border-white/20"
                    style={{
                      width: '60%',
                      height: '60%',
                      top: i * 10 + '%',
                      left: i * 10 + '%',
                      zIndex: 3 - i
                    }}
                    initial={{ rotate: (i - 1) * 5 }}
                    animate={{ rotate: (i - 1) * 5 }}
                  >
                    <div className="relative w-full h-full aspect-[3/4]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 h-full">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-white font-medium">项目图库</h4>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setIsOpen(false)
                }}
                className="text-white/70 hover:text-white"
                aria-label="关闭文件夹"
                title="关闭文件夹"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 h-[calc(100%-2rem)] overflow-y-auto">
              {images.map((image, i) => (
                <motion.div
                  key={i}
                  className="relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer"
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                  whileHover={{ scale: 1.05 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleImageClick(i)
                  }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* 全屏查看模式 */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh] w-full mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 0.8, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative rounded-xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10">
                <div className="relative">
                  <Image
                    src={images[selectedImage].src}
                    alt={images[selectedImage].alt}
                    width={1000}
                    height={700}
                    className="object-contain w-full"
                    style={{ maxHeight: "70vh" }}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-white font-medium mb-1">{images[selectedImage].alt}</h4>
                </div>
              </div>
              <button
                className="absolute top-4 right-4 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center"
                onClick={handleClose}
                aria-label="关闭全屏查看"
                title="关闭全屏查看"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  
  // 状态管理
  const [expandedStep, setExpandedStep] = useState<number | null>(null)
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0) // 添加轮播图当前索引状态

  // 个人照片轮播图片
  const heroImages = [
    "/hero1.jpg",
  ]

  // 运营作品图片
  const intelImages = [
    {
      src: "/intel.png",
      alt: "英特尔校园AI赋能站活动"
    },
    {
      src: "/intel0.jpg",
      alt: "英特尔高校快闪店"
    },
    {
      src: "/intel1.jpg",
      alt: "英特尔校园活动展台"
    },
    {
      src: "/intel2.png",
      alt: "英特尔AI实验室推广"
    },
    {
      src: "/intel3.jpg",
      alt: "英特尔校园AI公开课宣发"
    }
  ]

  const xiaohongshuImages = [
    "/xiaohongshu1.png",
    "/xiaohongshu2.png",
    "/xiaohongshu3.png",
    "/xiaohongshu4.jpg"
  ]

  // 活动策划图片
  const bawangchaji: Array<{ src: string; alt: string }> = [
    {
      src: "/bawang2.jpg",
      alt: "霸王茶姬赞助歌手大赛现场"
    },
    {
      src: "/bawang1.jpg",
      alt: "校园KOL打卡"
    },
    {
      src: "/bawang3.jpg",
      alt: "校园推广活动"
    },
    {
      src: "/bawang4.jpg",
      alt: "品牌互动现场"
    },
    {
      src: "/bawang5.jpg",
      alt: "私域主题拉新"
    }
  ]

  const yinghuoImages = [
    {
      src: "/mala1.jpg",
      alt: "麻辣王子赞助摊位"
    },
    {
      src: "/mala2.jpg",
      alt: "辣条竞速挑战"
    },
    {
      src: "/mala3.jpg",
      alt: "麻辣王子产品展示"
    },
    {
      src: "/mala4.jpg",
      alt: "品牌设计物料展示"
    },
    {
      src: "/mala5.jpg",
      alt: "音乐节现场"
    }
  ]
  
  // 添加萤火音乐节图片自动轮播功能
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % yinghuoImages.length);
    }, 5000); // 每5秒切换一次图片
    
    return () => clearInterval(timer); // 清除定时器
  }, [yinghuoImages.length]);

  const galaEventImages = [
    {
      src: "/gala2.jpg",
      alt: "演唱会电影放映大合影"
    },
    {
      src: "/gala1.jpg",
      alt: "部门工作人员合影"
    },
    {
      src: "/gala3.jpg",
      alt: "歌王争霸赛现场"
    },
    {
      src: "/gala4.jpg",
      alt: "选手与工作人员大合影"
    },
    {
      src: "/gala5.jpg",
      alt: "歌手大赛现场"
    },
    {
      src: "/gala2.jpg",
      alt: "演唱会电影放映大合影"
    }
  ]

  const handleDownloadResume = () => {
    // 创建一个链接元素
    const link = document.createElement('a')
    link.href = '/resume.pdf'
    link.download = '李俊良—西南大学.pdf'  // 下载时的文件名
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white font-bold text-xl"
            >
              李俊良作品集
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {["首页", "运营作品", "活动策划", "核心技能"].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#section-${index}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* 英雄区域 */}
      <section id="section-0" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        </motion.div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl lg:text-7xl font-bold text-white mb-6"
              >
                李俊良
                
                <span className="block text-3xl lg:text-4xl text-blue-300 mt-2">西南大学（211） 本科大三在读

                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-white/80 mb-8 leading-relaxed"
              >
                出海|产品|运营|BD|GTM
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-white/80 mb-8 leading-relaxed"
              >
                具备较强的商业敏感度与跨文化沟通能力。
                以数据分析驱动决策，以执行力完成闭环。
                最快六月中到岗，可实习六个月，每周全职出勤五天。英文水平过关，可作为工作语言。
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
                  onClick={() => document.getElementById("section-1")?.scrollIntoView({ behavior: "smooth" })}
                >
                  查看我的作品
                  <ChevronDown className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white bg-white/10 px-8 py-3 text-lg"
                  onClick={handleDownloadResume}
                >
                  下载简历
                  <Download className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex items-center justify-center lg:justify-start space-x-2 text-white/80 mt-6"
              >
                <Mail className="w-5 h-5" />
                <span>Adagiowuhu@outlook.com</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full max-w-md mx-auto h-96 lg:h-[500px]">
                <Carousel images={heroImages} autoPlay={false} interval={5000} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-lg" />
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-white/60" />
        </motion.div>
      </section>

      {/* 运营作品展示栏目 */}
      <section id="section-1" className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">运营作品展示</h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">展示我在产品运营和内容运营方面的实战经验和成果</p>
          </motion.div>

          <div className="space-y-20">
            {/* 英特尔产品运营作品 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-blue-300">英特尔校园AI赋能站项目</h3>
                          <p className="text-white/70">2023.03 - 2023.08</p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <p className="text-white/90 leading-relaxed">
                        "英才生计划"是由英特尔（中国）有限公司市场部发起的高校品牌共建项目，旨在借助头部科技品牌与学生群体间的双向联动，提升AI硬件产品在高校圈层的影响力。2025年春季，我参与策划并落地"英特尔校园AI赋能站"项目，聚焦AIPC（AI PC）新品与AI插件的校园场景化体验，结合线下互动摊位与线上传播任务，打造"沉浸式+任务导向"用户参与路径，同时推动英特尔AI硬件产品在高校圈层的影响力。
                        </p>
                        <p className="text-white/90 leading-relaxed">
                          作为项目核心运营负责人，我主导了从策划到执行的全流程工作：设计了"Ultra创作坊"等主题场景，通过实际应用展示英特尔AI PC的性能优势和实用功能，既推广了AI技术应用，也巧妙地提升英特尔硬件产品在学生群体中的品牌认知度和产品曝光率；组织了校园KOL打卡活动，通过社交媒体扩大项目影响力；建立了完整的数据追踪体系，实时监控活动效果并进行优化调整。我还负责与校方协调场地资源、招募和培训现场工作人员，确保活动顺利进行。
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-300 mb-2">18%+</div>
                          <div className="text-white/70">平均报名转化率</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-300 mb-2">5000+</div>
                          <div className="text-white/70">触达学生群体</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-300 mb-2">1w+</div>
                          <div className="text-white/70">活动有效曝光</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-300 mb-2">2</div>
                          <div className="text-white/70">活动落地校区</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-blue-300">核心成果：</h4>
                        <ul className="space-y-2 text-white/80">
                          <li>• 创建了"沉浸式+任务导向"的用户参与模式，构建高校场景化AI体验闭环，提升学生体验</li>
                          <li>• 实现高效的用户参与转化路径，借助三段式交互任务设计，显著提升用户参与深度</li>
                          <li>• 建立了校园KOL合作网络，带动品牌曝光与内容扩散增长</li>
                          <li>• 项目机制被纳入总部示范模板，为品牌构建高效可复制的校园传播模型</li>
                        </ul>
                      </div>
                    </div>

                    <div className="h-96 lg:h-full">
                      <FolderGallery images={intelImages} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* 小红书内容运营成果 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="flex items-center justify-center p-8 order-2 lg:order-1">
                      <IPhoneCarousel images={xiaohongshuImages} autoPlay={false} />
                    </div>

                    <div className="p-8 lg:p-12 order-1 lg:order-2">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-pink-300">网易声浪计划内容运营</h3>
                          <p className="text-white/70">2024.06 - 2024.09</p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <p className="text-white/90 leading-relaxed">
                        深度参与"浪花"小程序线上推广活动，面对提升项目声量和品牌影响力的挑战，我选择MBTI性格板块作为内容突破口。作为内容创作小组成员，我独立完成从选题、策划到撰写、发布的全流程工作，利用Canva、醒图等工具创建视觉内容，并通过差异化定位、系统化内容矩阵、数据驱动创作等策略，在小红书平台累计发布图文内容100+篇。                        </p>
                        <p className="text-white/90 leading-relaxed">
                        通过将MBTI性格分析与音乐偏好相结合的创新方式，我建立了独特的内容赛道，为每种性格类型设计专属视觉元素，精心设计互动问题提高用户参与度
                        ，同时巧妙植入小程序引导优化转化路径。这些努力最终成功将项目声量提升30%，显著增强了项目的市场影响力和品牌知名度，提高了"浪花"小程序的用户活跃度和留存率，同时也建立了稳定的内容生产流程和质量标准。
                        </p>
                      </div>

                      <div className="space-y-6 mb-8">
                        <div>
                          <h4 className="font-semibold text-pink-300 mb-3">运营策略亮点：</h4>
                          <div className="grid grid-cols-1 gap-3">
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">内容热点捕捉机制：差异化定位</div>
                              <div className="text-white/70 text-sm">研究UGC内容特点，将MBTI性格分析作为主力赛道，明确爆款选题方向</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">模板标准化视觉策略</div>
                              <div className="text-white/70 text-sm">增强平台统一识别度，确保内容在信息流中保持辨识度和调性统一，提升信息节奏感。</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">"内容即运营"思维转化意识</div>
                              <div className="text-white/70 text-sm">内容不仅视为图文表达，更是"转化节点"在文末设置投票等机制，巧妙植入"浪花"小程序引导，建立从内容到小程序的用户转化路径"</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-pink-300 mb-1">100+</div>
                            <div className="text-white/70 text-sm">发布篇数</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-pink-300 mb-1">1,000,000+</div>
                            <div className="text-white/70 text-sm">总曝光量</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-pink-300 mb-1">15%</div>
                            <div className="text-white/70 text-sm">平均互动率</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 活动策划作品栏目 */}
      <section id="section-2" className="py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">活动策划作品</h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              展示我在活动策划和品牌合作方面的创新思维和执行能力
            </p>
          </motion.div>

          <div className="space-y-20">
            {/* 霸王茶姬校园私域拉新活动 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-green-300">霸王茶姬校园私域拉新活动</h3>
                          <p className="text-white/70">2024.04 - 2024.05</p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <div>
                          <h4 className="font-semibold text-green-300 mb-2">活动背景：</h4>
                          <p className="text-white/90 leading-relaxed">
                          面对校内大型品牌活动经费紧张的现实问题，与霸王茶姬品牌一拍即合。彼时，霸王茶姬正在加速下沉至高校人群，其品牌希望在高校市场建立品牌影响力，并构建私域流量池。我作为对外联络部部长，负责策划了一场针对大学生群体的校园营销活动。此次合作不仅旨在为"校园歌手大赛"等大型活动提供实物与现金支持，更帮助霸王茶姬在校内实现私域运营用户增长，进一步拉动学生消费群体的转化效率。
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-green-300 mb-2">策划思路：</h4>
                          <p className="text-white/90 leading-relaxed">
                            以"以东方茶，汇西大友"为主题，结合大学生的社交需求和消费习惯，设计了线上线下联动的营销方案。通过校园KOL合作、社群运营和创意互动，打造了一个具有强烈校园文化特色的品牌体验。实现"双赢"校园品牌合作。
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <h4 className="font-semibold text-green-300">执行方案亮点：</h4>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <div className="font-medium text-white">赞助物资多样化</div>
                              <div className="text-white/70 text-sm">采用奶茶+优惠券抽奖+赠送物资的组合方式，在缓解资金压力的同时，有效提高用户参与，增加品牌曝光</div>
                            </div>
                          </div>
                          <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <div className="font-medium text-white">搭建品牌与用户的沟通场域</div>
                              <div className="text-white/70 text-sm">活动后社群不解散，而是继续推送霸王茶姬新品上线、学生专属优惠等内容，培养用户持续关注与自发传播意愿，形成低成本二次触达与品牌记忆沉淀。</div>
                            </div>
                          </div>
                          <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <div className="font-medium text-white">反哺线下体验，提升长期合作价值</div>
                              <div className="text-white/70 text-sm">活动中抽取的奶茶优惠券具有一定使用要求如使用期限和线下门店规定，反哺线下门店。</div>
                              <div className="text-white/70 text-sm">该方案具有可复制性，为后续与校内其他品牌合作提供了参考模板。</div>

                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-300 mb-2">2000+</div>
                          <div className="text-white/70">新增私域用户</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-300 mb-2">80%</div>
                          <div className="text-white/70">用户留存率</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-300 mb-2">5000+</div>
                          <div className="text-white/70">赞助曝光量</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-300 mb-2">8000+</div>
                          <div className="text-white/70">赞助金额</div>
                        </div>
                      </div>
                    </div>

                    <div className="h-96 lg:h-full">
                      <FolderGallery images={bawangchaji} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* 萤火音乐节麻辣王子赞助活动 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="h-96 lg:h-full order-2 lg:order-1 relative">
                      {/* 替换原来的FolderGallery组件为直接的图片轮播 */}
                      <div className="relative w-full h-full p-6 flex items-center justify-center flex-col">
                        <div className="relative w-11/12 aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-white/20">
                          {yinghuoImages.map((image, index) => (
                            <div 
                              key={index} 
                              className={`absolute inset-0 transition-opacity duration-500 ${
                                index === currentIndex ? "opacity-100" : "opacity-0"
                              }`}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover"
                              />
                              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                                <h4 className="text-white font-medium mb-1">{image.alt}</h4>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* 底部指示器 - 移至图片下方 */}
                        <div className="mt-4 flex space-x-3 z-20">
                          {yinghuoImages.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentIndex(index)}
                              className={`w-3 h-3 rounded-full transition-colors ${
                                index === currentIndex 
                                  ? "bg-orange-500 scale-110" 
                                  : "bg-gray-400/50 hover:bg-gray-300"
                              }`}
                              title={`切换到图片 ${index + 1}`}
                              aria-label={`切换到图片 ${index + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-8 lg:p-12 order-1 lg:order-2">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-orange-300">萤火音乐节麻辣王子赞助活动</h3>
                          <p className="text-white/70">2024.11 - 2024.12</p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <div>
                          <h4 className="font-semibold text-orange-300 mb-2">项目背景：</h4>
                          <p className="text-white/90 leading-relaxed">
                          "萤火音乐节"是西南大学一年一度的大型草坪音乐活动，也是面向全校学生的IP级文娱项目，汇聚校内各大音乐社团与艺术类组织，覆盖观众超数千人次，具备显著的品牌露出与场景营销价值。麻辣王子作为本地知名休闲食品品牌，近年来持续加码学生市场渗透，此次以冠名赞助形式深度绑定萤火音乐节，实现线上线下品牌声量共振。
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-orange-300 mb-2">策划全流程：</h4>
                          <p className="text-white/90 leading-relaxed">
                            从前期的市场调研、合作方案制定，到活动执行和后期效果评估，
                            我全程参与并主导了整个赞助活动的策划工作。通过创新的品牌植入方式和互动体验设计，
                            成功实现了品牌赞助和活动开展的深度融合。
                          </p>
                        </div>
                      </div>

                      <div className="space-y-6 mb-8">
                        <div>
                          <h4 className="font-semibold text-orange-300 mb-3">创新亮点：</h4>
                          <div className="space-y-3">
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">沉浸式品牌体验区</div>
                              <div className="text-white/70 text-sm">
                              将"麻辣王子能量补给站"打造成音乐节线下装置核心，通过品牌摊位、互动小游戏、试吃打卡等多元互动方式增强现场参与感，打通"看演出+吃零食"联动场景；
                              </div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">任务驱动式互动</div>
                              <div className="text-white/70 text-sm">设计"辣条竞速"互动任务，将产品试吃体验游戏化，参赛者需在限时内完成辣条挑战，速度最快者可获得品牌大礼包奖励；该机制有效调动现场参与氛围，实现"产品试吃+用户打卡+品牌奖品"三维联动，增强品牌记忆点与转化率。</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">社交媒体整合营销</div>
                              <div className="text-white/70 text-sm">结合音乐节热点，通过组织官方账号，成员KOL小红书账号，策划传播内容，实现品牌曝光与用户互动的双向赋能。</div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-orange-300 mb-3">个人贡献与收获：</h4>
                          <ul className="space-y-2 text-white/80">
                            <li>• 与麻辣王子市场负责人3轮沟通，敲定赞助资源包（含现金支持与物资配送），最终促成价值逾7,000元的冠名合作协议</li>
                            <li>• 主导现场摊位动线规划与互动任务机制设计，组织志愿者管理与内容引导，确保品牌在草坪区域形成多点高频曝光；</li>
                            <li>• 营销结束后主导撰写项目复盘报告，并提供"活动-场景-品牌"三点式复盘框架供品牌方在其他校园合作中参考，获得品牌方高度评价。</li>                         </ul>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-orange-300 mb-1">200+</div>
                            <div className="text-white/70 text-sm">现场参与人数</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-orange-300 mb-1">3000+</div>
                            <div className="text-white/70 text-sm">社媒总曝光</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-orange-300 mb-1">98%</div>
                            <div className="text-white/70 text-sm">学生满意度</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* 大型晚会活动策划 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col">
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-purple-300">大型晚会活动策划</h3>
                          <p className="text-white/70">2023.09 - 2024.11</p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <div>
                          <h4 className="font-semibold text-purple-300 mb-2">项目概述：</h4>
                          <p className="text-white/90 leading-relaxed">
                          负责策划并执行了多场千人规模的校园晚会，涵盖舞台设计、节目编排、嘉宾邀请、现场执行等全流程工作。通过创新的互动环节设计和精心的流程安排，成功打造了一场场令人难忘的视听盛宴。例如演唱会大电影放映，抓住学生与音乐现场的痛点，成功打造"荧幕绘青春，乐音汇时代"演唱会放映品牌活动。
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-purple-300 mb-2">核心挑战：</h4>
                          <p className="text-white/90 leading-relaxed">
                          面对紧张的筹备周期和复杂的协调工作，我建立了完整的项目管理体系，协调了包括场地方、供应商、演出团队、社团协会在内的多个合作方，确保了活动的顺利进行和预期效果的达成。
                          </p>
                        </div>
                      </div>

                      <div className="space-y-6 mb-8">
                        <div>
                          <h4 className="font-semibold text-purple-300 mb-3">策划亮点：</h4>
                          <div className="space-y-3">
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">品牌式主题活动设计</div>
                              <div className="text-white/70 text-sm">以演唱会放映为核心场景，每学期固定放映，使其从一次性活动升级为校园品牌内容IP，提升学生期待感与参与粘性，形成稳定传播势能。</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">创新化赛制编排</div>
                              <div className="text-white/70 text-sm">
                              创新歌手大赛赛制，分两个赛段进行，第一赛段以双人合作舞台为主，打破传统独唱模式，鼓励歌手合作，增强参与者间的交流与创意碰撞，提升舞台多样性和观赏性
                              </div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                              <div className="font-medium text-white mb-1">社群文化构建</div>
                              <div className="text-white/70 text-sm">活动前后形成持续互动的社群，打造专属于同好者的身份认同。</div>
                            </div>
                          </div>
                        </div>

                        {/* 时间轴流程图 */}
                        <div>
                          <h4 className="font-semibold text-purple-300 mb-3">晚会落地全流程：</h4>
                          <div className="relative overflow-x-auto pb-6">
                            <div className="min-w-max">
                              {/* 时间轴容器 */}
                              <div className="flex flex-col">
                                {/* 阶段标题 */}
                                <div className="flex mb-2">
                                  <div className="w-1/3 px-3">
                                    <div className="text-purple-300 font-medium text-center py-2 bg-purple-900/30 rounded-lg">前期筹备阶段</div>
                                  </div>
                                  <div className="w-1/3 px-3">
                                    <div className="text-purple-300 font-medium text-center py-2 bg-purple-900/30 rounded-lg">中期执行阶段</div>
                                  </div>
                                  <div className="w-1/3 px-3">
                                    <div className="text-purple-300 font-medium text-center py-2 bg-purple-900/30 rounded-lg">现场执行与后期复盘</div>
                                  </div>
                        </div>

                                {/* 时间轴线 */}
                                <div className="relative flex items-center mb-4">
                                  <div className="h-1 flex-grow bg-gradient-to-r from-purple-600/50 via-purple-400/50 to-purple-600/50 rounded-full"></div>
                                </div>

                                {/* 时间节点 */}
                                <div className="flex">
                                  {[
                                    {
                                      phase: "前期",
                                      title: "确立活动主题",
                                      details: [
                                        "明确晚会核心目标（才艺大赛/校园文化）",
                                        "确定主视觉风格与受众群体",
                                        "拟定主标题 & 副标题"
                                      ]
                                    },
                                    {
                                      phase: "前期",
                                      title: "策划案撰写",
                                      details: [
                                        "输出完整策划书（内容结构、流程安排、预算初估）",
                                        "明确每周进度时间线（如节目审核、物料印刷、联排时间）"
                                      ]
                                    },
                                    {
                                      phase: "前期",
                                      title: "场地申请审批",
                                      details: [
                                        "校内：提交校团委、学工部审批",
                                        "商家赞助审批，合同签订",
                                        "协调后勤、保卫、音响灯光技术团队"
                                      ]
                                    },
                                    {
                                      phase: "前期",
                                      title: "节目征集与赛制",
                                      details: [
                                        "内部：班级推荐、自愿报名、社团招募",
                                        "外部：邀请专业评委、合作歌手或品牌KOL",
                                        "赛制设计：分赛段、投票机制、互动环节等"
                                      ]
                                    },
                                    {
                                      phase: "前期",
                                      title: "赞助对接",
                                      details: [
                                        "撰写招商PPT，发送合作意向书",
                                        "洽谈资源置换内容（现金/礼品/品牌露出）",
                                        "整合入流程物料需求"
                                      ]
                                    },
                                    {
                                      phase: "中期",
                                      title: "宣传物料设计",
                                      details: [
                                        "设计视觉主KV、节目单、海报、视频预告等",
                                        "渠道覆盖：公众号、QQ/微信群、校园频道、小红书",
                                        "四阶段传播策略：预热-倒计时-现场-回顾"
                                      ]
                                    },
                                    {
                                      phase: "中期",
                                      title: "节目审查与彩排",
                                      details: [
                                        "对每个节目进行内容审核（风格/时间/是否违规）",
                                        "制定联排计划（技术对接+舞台走位+灯光音响）",
                                        "联排现场配套制作流程表与应急预案"
                                      ]
                                    },
                                    {
                                      phase: "中期",
                                      title: "物资统筹与人员",
                                      details: [
                                        "明确各组分工：舞台组、灯控组、后台组、观众引导组",
                                        "提前布置舞台、签到区、品牌摊位等关键区域",
                                        "设立专人负责道具/奖品/赞助物品核验"
                                      ]
                                    },
                                    {
                                      phase: "执行",
                                      title: "现场流程把控",
                                      details: [
                                        "安排总导演负责全场控节奏，与后台保持沟通",
                                        "设立\"应急处理小组\"（如麦克风故障、人员缺位等）",
                                        "现场气氛调动机制：观众互动、品牌小游戏穿插"
                                      ]
                                    },
                                    {
                                      phase: "复盘",
                                      title: "活动总结与复盘",
                                      details: [
                                        "整理现场照片、视频、媒体报道，输出图文回顾",
                                        "汇总预算使用情况，提交赞助反馈报告",
                                        "项目组内部复盘会议，为下一期活动留档"
                                      ]
                                    }
                                  ].map((step, index) => (
                                    <div key={index} className={`${index < 5 ? 'w-1/5' : index < 8 ? 'w-1/3' : 'w-1/2'} px-2`}>
                                      <div 
                                        className="bg-white/5 hover:bg-white/10 rounded-lg p-3 cursor-pointer transition-all border border-white/10 h-full"
                                        onClick={() => setExpandedStep(expandedStep === index ? null : index)}
                                      >
                                        <div className="relative">
                                          <div className="absolute -top-9 left-1/2 transform -translate-x-1/2">
                                            <div className="w-5 h-5 rounded-full bg-purple-500 border-2 border-purple-300"></div>
                                          </div>
                                        </div>
                                        <div className="text-center text-white text-sm font-medium mb-1">{step.title}</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* 点击展开详情的弹窗 */}
                          {expandedStep !== null && (
                            <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                              <div className="flex justify-between items-center mb-3">
                                <h5 className="font-medium text-purple-300">
                                  {expandedStep < 10 ? [
                                    "确立活动主题",
                                    "策划案撰写",
                                    "场地申请审批",
                                    "节目征集与赛制",
                                    "赞助对接",
                                    "宣传物料设计",
                                    "节目审查与彩排",
                                    "物资统筹与人员",
                                    "现场流程把控",
                                    "活动总结与复盘"
                                  ][expandedStep] : ""}
                                </h5>
                                <button 
                                  onClick={() => setExpandedStep(null)}
                                  className="text-white/60 hover:text-white"
                                  aria-label="关闭详情"
                                  title="关闭详情"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                  </svg>
                                </button>
                              </div>
                              
                              <div className="space-y-3">
                                {expandedStep < 10 && [
                                  {
                                    phase: "前期",
                                    title: "确立活动主题",
                                    details: [
                                      "明确晚会核心目标（才艺大赛/校园文化）",
                                      "确定主视觉风格与受众群体",
                                      "拟定主标题 & 副标题"
                                    ]
                                  },
                                  {
                                    phase: "前期",
                                    title: "策划案撰写",
                                    details: [
                                      "输出完整策划书（内容结构、流程安排、预算初估）",
                                      "明确每周进度时间线（如节目审核、物料印刷、联排时间）"
                                    ]
                                  },
                                  {
                                    phase: "前期",
                                    title: "场地申请审批",
                                    details: [
                                      "校内：提交校团委、学工部审批",
                                      "商家赞助审批，合同签订",
                                      "协调后勤、保卫、音响灯光技术团队"
                                    ]
                                  },
                                  {
                                    phase: "前期",
                                    title: "节目征集与赛制",
                                    details: [
                                      "内部：班级推荐、自愿报名、社团招募",
                                      "外部：邀请专业评委、合作歌手或品牌KOL",
                                      "赛制设计：分赛段、投票机制、互动环节等"
                                    ]
                                  },
                                  {
                                    phase: "前期",
                                    title: "赞助对接",
                                    details: [
                                      "撰写招商PPT，发送合作意向书",
                                      "洽谈资源置换内容（现金/礼品/品牌露出）",
                                      "整合入流程物料需求"
                                    ]
                                  },
                                  {
                                    phase: "中期",
                                    title: "宣传物料设计",
                                    details: [
                                      "设计视觉主KV、节目单、海报、视频预告等",
                                      "渠道覆盖：公众号、QQ/微信群、校园频道、小红书",
                                      "四阶段传播策略：预热-倒计时-现场-回顾"
                                    ]
                                  },
                                  {
                                    phase: "中期",
                                    title: "节目审查与彩排",
                                    details: [
                                      "对每个节目进行内容审核（风格/时间/是否违规）",
                                      "制定联排计划（技术对接+舞台走位+灯光音响）",
                                      "联排现场配套制作流程表与应急预案"
                                    ]
                                  },
                                  {
                                    phase: "中期",
                                    title: "物资统筹与人员",
                                    details: [
                                      "明确各组分工：舞台组、灯控组、后台组、观众引导组",
                                      "提前布置舞台、签到区、品牌摊位等关键区域",
                                      "设立专人负责道具/奖品/赞助物品核验"
                                    ]
                                  },
                                  {
                                    phase: "执行",
                                    title: "现场流程把控",
                                    details: [
                                      "安排总导演负责全场控节奏，与后台保持沟通",
                                      "设立\"应急处理小组\"（如麦克风故障、人员缺位等）",
                                      "现场气氛调动机制：观众互动、品牌小游戏穿插"
                                    ]
                                  },
                                  {
                                    phase: "复盘",
                                    title: "活动总结与复盘",
                                    details: [
                                      "整理现场照片、视频、媒体报道，输出图文回顾",
                                      "汇总预算使用情况，提交赞助反馈报告",
                                      "项目组内部复盘会议，为下一期活动留档"
                                    ]
                                  }
                                ][expandedStep].details.map((detail, idx) => (
                                  <div key={idx} className="bg-white/5 p-3 rounded-lg">
                                    <div className="text-white/90">{detail}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* 关键数据指标 */}
                        <div className="grid grid-cols-3 gap-4 text-center mt-6">
                          <div>
                            <div className="text-2xl font-bold text-purple-300 mb-1">1000+</div>
                            <div className="text-white/70 text-sm">参会人数</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-purple-300 mb-1">98%</div>
                            <div className="text-white/70 text-sm">满意度</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-purple-300 mb-1">20+</div>
                            <div className="text-white/70 text-sm">合作方数量</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 lg:p-12 bg-gradient-to-br from-purple-900/20 to-purple-600/10 border-t border-white/10">
                      <div className="space-y-8">
                        <h4 className="text-xl font-bold text-purple-300 text-center mb-8">活动精彩瞬间</h4>

                        {/* Auto-scrolling Images Layout */}
                        <div className="relative overflow-hidden rounded-2xl">
                          <motion.div
                            className="flex space-x-6"
                            animate={{
                              x: [0, -400, -800, -1200, -1600, 0],
                            }}
                            transition={{
                              duration: 20,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                            }}
                          >
                            {galaEventImages.map((image, index) => (
                              <motion.div
                                key={index}
                                className="flex-shrink-0 cursor-pointer group"
                                whileHover={{
                                  scale: 1.05,
                                  y: -10,
                                  transition: {
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 20,
                                  },
                                }}
                                onClick={() => {
                                  setSelectedImage({
                                    src: image.src,
                                    alt: image.alt,
                                  })
                                }}
                              >
                                <div className="relative w-80 h-48 rounded-2xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                                  <Image
                                    src={image.src || "/placeholder.svg"}
                                    alt={image.alt}
                                    fill
                                    className="object-cover transition-all duration-500 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <p className="text-sm font-medium">{image.alt}</p>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </motion.div>
                        </div>

                        {/* Image Modal */}
                        {selectedImage && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
                            onClick={() => setSelectedImage(null)}
                          >
                            <motion.div
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                              className="relative max-w-4xl max-h-[90vh] mx-4"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-md border border-white/20">
                                <Image
                                  src={selectedImage.src || "/placeholder.svg"}
                                  alt={selectedImage.alt}
                                  width={800}
                                  height={450}
                                  className="object-cover w-full h-auto"
                                />

                                {/* Close Button */}
                                <button
                                  onClick={() => setSelectedImage(null)}
                                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                                  title="关闭图片"
                                  aria-label="关闭图片"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M6 18L18 6M6 6l12 12"
                                    />
                                  </svg>
                                </button>
                              </div>
                            </motion.div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 核心技能栏目 */}
      <section id="section-3" className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">核心技能</h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">专业技能与实战经验的完美结合，为企业创造更大价值</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* 办公能力 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white h-full">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                        <path d="M9 12v-1h6v1"></path>
                        <path d="M9 16v-1h6v1"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-blue-300">高效办公</h3>
                      <p className="text-white/60">Office Efficiency</p>
                    </div>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    熟练掌握各类办公与项目管理工具，擅长使用 Word / PPT 飞书云文档进行高效汇报文档撰写与视觉化表达，精通 Excel 基础函数、数据透视表与数据清洗技巧；深度使用飞书云文档，提高协作效率，在团队协作中进行任务拆解与进度追踪。
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* 运营能力 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white h-full">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9"></path>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-green-300">运营能力</h3>
                      <p className="text-white/60">Operations</p>
                    </div>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    具备从0到1策划、落地、复盘的完整项目执行经验，擅长用户路径设计、社群任务机制、内容传播节奏把控等环节，熟悉校园场景下的活动运营、品牌植入与私域增长模型，具备策略思维与执行力并重的运营能力。
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* 活动策划 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white h-full">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-purple-300">活动策划</h3>
                      <p className="text-white/60">Event Planning</p>
                    </div>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    具备从创意构思到落地执行的全流程活动策划能力，善于整合多方资源实现营销目标。
                    注重活动的创新性和话题性，能够结合品牌特色设计独特的用户体验。
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI能力 */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white h-full">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-orange-300">AI能力</h3>
                      <p className="text-white/60">AI Tools Application</p>
                    </div>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    积极拥抱AI技术革新，熟练运用各类AI工具提升工作效率。通过Vercel、cursor进行AI前端编程的能力，可独立制作简易网站；掌握Midjourney、Claude等AI工具，能够快速生成高质量视觉素材,辅助数据可视化；熟练使用ChatGPT等大语言模型辅助内容创作与数据分析；了解AI工具在运营场景中的应用方向，能够将AI能力与业务需求有机结合。
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 联系我 */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">让我们开始合作</h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
              如果您对我的经历和能力感兴趣，欢迎与我联系，期待与您的合作机会
            </p>

            <div className="flex justify-center">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
                onClick={() =>
                  (window.location.href =
                    "mailto:Adagiowuhu@outlook.com?subject=合作咨询&body=您好，我对您的作品集很感兴趣，希望能进一步了解合作机会。")
                }
              >
                <Mail className="mr-2 w-5 h-5" />
                发送邮件
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="py-8 border-t border-white/20">
        <div className="container mx-auto px-6">
          <div className="text-center text-white/60">
            <p>&copy; 2025 李俊良的个人作品集. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
