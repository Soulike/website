import {type Category} from '@schema/blog';
import {
  type ButtonProps,
  Empty,
  type InputProps,
  Listy,
  type ModalProps,
  Pagination,
  type PaginationProps,
  type PopconfirmProps,
  Spin,
  type TagProps,
  theme,
} from 'antd';

import {ArticleListModal} from './components/ArticleListModal';
import {CategoryListItem} from './components/CategoryListItem';
import {ModifyModal} from './components/ModifyModal';
import Style from './styles.module.css';

interface Props {
  loading: boolean;

  idToCategory: Map<Category['id'], Category> | null;
  categoryToArticleNumberMap: Map<Category['id'], number> | null;
  currentPage: number;
  pageSize: number;
  onPaginationChange: NonNullable<PaginationProps['onChange']>;

  isArticleListModalVisible: boolean;
  categoryIdOfArticleListModal: number;
  onArticleAmountTagClick: (id: number) => TagProps['onClick'];
  onArticleListModalOk: ModalProps['onOk'];
  onArticleListModalCancel: ModalProps['onCancel'];

  onModifyButtonClick: (id: number) => ButtonProps['onClick'];
  isModifyModalVisible: boolean;
  onModifyModalOk: ModalProps['onOk'];
  onModifyModalCancel: ModalProps['onCancel'];
  nameOfCategoryToModify: string;
  onCategoryNameInputChange: InputProps['onChange'];

  onDeleteCategoryButtonClick: (id: number) => ButtonProps['onClick'];
  onDeleteCategoryConfirm: PopconfirmProps['onConfirm'];
  onArticleDeletedInModal?: () => void;
}

export function ManageView(props: Props) {
  const {
    loading,
    idToCategory,
    categoryToArticleNumberMap,
    currentPage,
    pageSize,
    onPaginationChange,
    categoryIdOfArticleListModal,
    isArticleListModalVisible,
    onArticleAmountTagClick,
    onArticleListModalOk,
    onArticleListModalCancel,
    onDeleteCategoryButtonClick,
    onDeleteCategoryConfirm,
    onArticleDeletedInModal,
    isModifyModalVisible,
    onModifyModalOk,
    onModifyModalCancel,
    onModifyButtonClick,
    nameOfCategoryToModify,
    onCategoryNameInputChange,
  } = props;
  const {token} = theme.useToken();

  const categories = Array.from(idToCategory?.values() ?? []);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedCategories = categories.slice(
    startIndex,
    startIndex + pageSize,
  );
  const borderedStyle = {
    border: `${token.lineWidth}px ${token.lineType} ${token.colorBorder}`,
    borderRadius: token.borderRadiusLG,
  };

  const categoryInModal = idToCategory?.get(categoryIdOfArticleListModal);
  return (
    <div className={Style.Manage}>
      <Spin spinning={loading}>
        {categories.length === 0 ? (
          <div className={Style.emptyContainer} style={borderedStyle}>
            <Empty />
          </div>
        ) : (
          <>
            <Listy<Category>
              items={paginatedCategories}
              rowKey={'id'}
              rowHoverable={false}
              classNames={{root: Style.listyRoot}}
              styles={{
                root: borderedStyle,
                item: {paddingInline: token.paddingLG},
              }}
              itemRender={(category) => {
                return (
                  <CategoryListItem
                    category={category}
                    articleAmount={
                      categoryToArticleNumberMap?.get(category.id) ?? 0
                    }
                    loading={loading}
                    onArticleAmountTagClick={onArticleAmountTagClick}
                    onModifyButtonClick={onModifyButtonClick}
                    onDeleteCategoryButtonClick={onDeleteCategoryButtonClick}
                    onDeleteCategoryConfirm={onDeleteCategoryConfirm}
                  />
                );
              }}
            />
            {categories.length > pageSize && (
              <nav aria-label={'Pagination'} className={Style.pagination}>
                <Pagination
                  align={'end'}
                  current={currentPage}
                  pageSize={pageSize}
                  total={categories.length}
                  pageSizeOptions={['5', '10', '15', '20']}
                  showSizeChanger={true}
                  hideOnSinglePage={true}
                  onChange={onPaginationChange}
                />
              </nav>
            )}
          </>
        )}
      </Spin>
      <ArticleListModal
        open={isArticleListModalVisible}
        categoryInModal={categoryInModal}
        onOk={onArticleListModalOk}
        onCancel={onArticleListModalCancel}
        onArticleDeleted={onArticleDeletedInModal}
      />
      <ModifyModal
        open={isModifyModalVisible}
        onOk={onModifyModalOk}
        onCancel={onModifyModalCancel}
        categoryName={nameOfCategoryToModify}
        onCategoryNameInputChange={onCategoryNameInputChange}
      />
    </div>
  );
}
