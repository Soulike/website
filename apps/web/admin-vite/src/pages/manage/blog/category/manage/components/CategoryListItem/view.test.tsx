import {cleanup, render, screen} from '@testing-library/react';
import {userEvent} from '@testing-library/user-event';
import {ConfigProvider} from 'antd';
import enUS from 'antd/locale/en_US.js';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {CategoryListItem} from './index.js';

describe('CategoryListItem', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('selects the category and confirms deletion only after approval', async () => {
    const user = userEvent.setup();
    const onDeleteClick = vi.fn();
    const onDeleteCategoryButtonClick = vi.fn(() => onDeleteClick);
    const onDeleteCategoryConfirm = vi.fn();

    render(
      <ConfigProvider locale={enUS}>
        <CategoryListItem
          category={{id: 21, name: 'Category 21'}}
          articleAmount={0}
          loading={false}
          onArticleAmountTagClick={vi.fn()}
          onModifyButtonClick={vi.fn()}
          onDeleteCategoryButtonClick={onDeleteCategoryButtonClick}
          onDeleteCategoryConfirm={onDeleteCategoryConfirm}
        />
      </ConfigProvider>,
    );

    const deleteButton = screen.getByRole('button', {name: 'delete'});
    await user.click(deleteButton);

    expect(onDeleteCategoryButtonClick).toHaveBeenCalledExactlyOnceWith(21);
    expect(onDeleteClick).toHaveBeenCalledOnce();
    expect(screen.getByText('Confirm deleting "Category 21"?')).toBeTruthy();
    expect(onDeleteCategoryConfirm).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', {name: 'OK'}));

    expect(onDeleteCategoryConfirm).toHaveBeenCalledOnce();
  });
});
