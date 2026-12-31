import {DeleteOutlined, EditOutlined} from '@ant-design/icons';
import {type Category} from '@schema/blog';
import {
  Button,
  type ButtonProps,
  Popconfirm,
  type PopconfirmProps,
  Space,
  Spin,
  Tag,
  type TagProps,
  Tooltip,
} from 'antd';

import styles from './styles.module.css';

export interface CategoryListItemProps {
  category: Category;
  articleAmount: number;
  loading: boolean;
  onArticleAmountTagClick: (id: Category['id']) => TagProps['onClick'];
  onModifyButtonClick: (id: Category['id']) => ButtonProps['onClick'];
  onDeleteCategoryButtonClick: (id: Category['id']) => ButtonProps['onClick'];
  onDeleteCategoryConfirm: PopconfirmProps['onConfirm'];
}

export function CategoryListItem(props: CategoryListItemProps) {
  const {
    category: {id, name},
    articleAmount,
    loading,
    onArticleAmountTagClick,
    onModifyButtonClick,
    onDeleteCategoryButtonClick,
    onDeleteCategoryConfirm,
  } = props;

  return (
    <div className={styles.categoryItem}>
      <div className={styles.categoryMeta}>
        <Tag color={'blue'} className={styles.categoryTag}>
          {name}
        </Tag>
      </div>
      <div className={styles.categoryActions}>
        <Spin size={'small'} spinning={loading}>
          <Tag
            onClick={onArticleAmountTagClick(id)}
            className={styles.articleAmountTag}
          >
            文章：
            {articleAmount}
          </Tag>
        </Spin>
        <Space.Compact size={'small'}>
          <Tooltip title={'Modify category'}>
            <Button
              type={'primary'}
              ghost={true}
              onClick={onModifyButtonClick(id)}
            >
              <EditOutlined />
            </Button>
          </Tooltip>
          <Tooltip title={'Delete category'}>
            <Popconfirm
              title={`Confirm deleting "${name}"?`}
              onConfirm={onDeleteCategoryConfirm}
            >
              <Button
                danger={true}
                ghost={true}
                onClick={onDeleteCategoryButtonClick(id)}
              >
                <DeleteOutlined />
              </Button>
            </Popconfirm>
          </Tooltip>
        </Space.Compact>
      </div>
    </div>
  );
}
