import React from 'react';
import Article from '../../components/Article';
import { useGetArticleQuery } from '../../redux/services/blog/ArticleAPI';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { motion } from "framer-motion";
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

function Articles() {
    const { data: articles, isError, error, isLoading } = useGetArticleQuery();
    if (isLoading) {
        return (
            <Box sx={{ width: '100%' }}>
                <LinearProgress />
            </Box>
        );
    }
    if (isError) {

        return <div>Error: {error.message}{console.log(error.status)}{console.log(articles)}</div>


    }

    return (
      <div className="bg-white relative">
        <div className="font-Barlow-Regular mt-32 max-w-[80%] h-auto  m-auto pb-24">
          <h4 className=" text-amber-400 text-center text-xl mb-2 pt-5">
            OUR RECENT NEWS
          </h4>
          <h3 className=" text-center text-6xl mb-12 font-bold">
            Tourist Blog
          </h3>

          <motion.div
            className="flex justify-between flex-wrap mb-75"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {articles &&
              articles.map((article) => (
                <motion.div key={article.id} variants={itemVariants}>
                  <Article article={article} />
                </motion.div>
              ))}
          </motion.div>
        </div>
      </div>
    );
}

export default Articles;