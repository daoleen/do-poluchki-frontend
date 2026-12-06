import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { ShoppingItemsGroupModel } from '../../model/shopping.items.group.model';
import { ShoppingCartService } from '../../service/shopping.cart.service';
import { ErrorProcessorService } from '../../service/error.processor.service';
import { AbstractShoppingItem } from '../../domain/abstract.shopping.item';
import { GroceryProductCategory } from '../../domain/grocery.product.category';
import { VirtualShoppingItem } from '../../domain/virtual.shopping.item';
import { ShopService } from '../../service/shop.service';
import { AddShoppingItemSheetComponent } from './add-shopping-item-sheet/add-shopping-item-sheet.component';
import { ShoppingItemCommand } from '../../command/shopping.item.command';

interface ConfettiPiece {
    left: number;
    color: string;
    delay: number;
    duration: number;
    borderRadius: string;
}

interface ProgressState {
    total: number;
    checked: number;
    percent: number;
    remaining: number;
    iconUrl: string;
    motivation: string;
}

const CONFETTI_COLORS: Array<string> = ['#FF7A3D', '#FFD23F', '#4CAF50', '#FF5252', '#2196F3'];

const TOAST_VISIBLE_MS = 2200;
const FINISH_DELAY_MS = 300;
const CONFETTI_COUNT = 60;
const CONFETTI_LIFETIME_MS = 3000;

@Component({
    selector: 'app-shopping-list',
    standalone: false,
    styleUrl: './shopping-list.component.scss',
    templateUrl: './shopping-list.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingListComponent implements OnInit, OnDestroy {
    productsCount: number = 0;
    productGroups: Array<ShoppingItemsGroupModel> = [];
    filteredProductGroups: Array<ShoppingItemsGroupModel> = [];
    selectedCategory: GroceryProductCategory = null;
    searchQuery: string = null;

    toastText: string | null = null;
    toastVisible: boolean = false;

    confettiPieces: Array<ConfettiPiece> = [];

    private toastTimer: ReturnType<typeof setTimeout> | null = null;
    private confettiTimer: ReturnType<typeof setTimeout> | null = null;
    private finishTimer: ReturnType<typeof setTimeout> | null = null;


    constructor(private shoppingCartService: ShoppingCartService, private errorProcessor: ErrorProcessorService,
        private cdRef: ChangeDetectorRef, private bottomSheet: MatBottomSheet)
    {
    }


    ngOnInit(): void {
        this.shoppingCartService.getShoppingItems().subscribe({
            next: (items: Array<AbstractShoppingItem>) => {
                const groupMaps: Map<number, ShoppingItemsGroupModel> = new Map<number, ShoppingItemsGroupModel>();

                items.forEach((item: AbstractShoppingItem) => {
                    if (!groupMaps.has(item.category.id)) {
                        const model: ShoppingItemsGroupModel = new ShoppingItemsGroupModel(item.category, []);
                        groupMaps.set(item.category.id, model);
                    }

                    groupMaps.get(item.category.id).items.push(item);
                });

                this.productsCount = items.length;
                this.productGroups = Array.from(groupMaps.values());
                this.filterProductGroups();
                this.cdRef.markForCheck();
            }, error: (error: any) => {
                this.errorProcessor.processError(error);
                this.cdRef.markForCheck();
            }
        })
    }


    selectCategory(category: GroceryProductCategory): void {
        this.selectedCategory = category;
        this.filterProductGroups();
        this.cdRef.markForCheck();
    }


    toggleItem(item: AbstractShoppingItem): void {
        item.active = !item.active;

        if (!item.active) {
            this.showToast(`✅ ${item.name} — вычеркнуто!`);
        }


        const allChecked: boolean = this.productGroups.flatMap((gm: ShoppingItemsGroupModel) => gm.items)
            .every((item: AbstractShoppingItem) => !item.active);

        if (allChecked && this.productsCount > 0) {
            this.finishTimer = setTimeout(() => {
                this.launchConfetti();
                this.showToast('🏆 Список закрыт! Ты — чемпион экономии!');
            }, FINISH_DELAY_MS);
        }

        this.cdRef.markForCheck();
    }


    onSearchChanged(): void {
        this.filterProductGroups();
    }


    openAddItemSheet(): void {
        this.bottomSheet.open(AddShoppingItemSheetComponent, {
            data: ShopService.AVAILABLE_PRODUCT_CATEGORIES,
            panelClass: 'shopping-item-sheet'
        }).afterDismissed().subscribe({
            next: (command: ShoppingItemCommand) => {
                if (command) {
                    this.addItem(command);
                }
            }
        });
    }


    get boughtCount(): number {
        const bought = this.productGroups.flatMap((gm: ShoppingItemsGroupModel) => gm.items)
            .filter((item: AbstractShoppingItem) => !item.active);
        return bought.length;
    }


    get boughtPercent(): number {
        const percent: number = this.boughtCount / this.productsCount * 100;
        return Math.floor(percent);
    }


    protected get progress(): ProgressState {
        const total: number = this.productsCount;
        const checked: number = this.boughtCount;
        const percent: number = total === 0 ? 0 : Math.round((checked / total) * 100);
        const remaining: number = total - checked;

        let iconUrl = '/assets/icons/progress/start.svg';
        let motivation = 'Список ждёт — пора в магазин!';
        if (percent === 0) {
            iconUrl = '/assets/icons/progress/start.svg';
            motivation = 'Список ждёт — пора в магазин!';
        } else if (percent < 30) {
            iconUrl = '/assets/icons/progress/walking.svg';
            motivation = 'Хорошее начало! Ещё чуть-чуть';
        } else if (percent < 60) {
            iconUrl = '/assets/icons/progress/running.svg';
            motivation = 'Ого, уже больше трети!';
        } else if (percent < 90) {
            iconUrl = '/assets/icons/progress/muscle.svg';
            motivation = 'Почти всё! Осталось чуть-чуть';
        } else if (percent < 100) {
            iconUrl = '/assets/icons/progress/fire.svg';
            motivation = 'Финишная прямая! Ты молодец';
        } else {
            iconUrl = '/assets/icons/progress/trophy.svg';
            motivation = 'Список закрыт! Ты — чемпион экономии';
        }

        return { total, checked, percent, remaining, iconUrl, motivation };
    }


    private addItem(command: ShoppingItemCommand): void {
        // Ищем группу нужной категории, если ее еще нет — создаем
        let targetGroup: ShoppingItemsGroupModel = this.productGroups
            .find((group: ShoppingItemsGroupModel) => group.category.id === command.category.id);

        if (!targetGroup) {
            targetGroup = new ShoppingItemsGroupModel(command.category, []);
            this.productGroups.push(targetGroup);
        }

        const newItem: VirtualShoppingItem = new VirtualShoppingItem(true, command.count, new Date(), command.name, command.category);
        targetGroup.items.unshift(newItem);
        this.productsCount++;

        this.filterProductGroups();
        this.showToast(`✨ Добавлено: ${command.name}`);
    }


    private filterProductGroups(): void {
        // глубокое клонирование
        this.filteredProductGroups = this.productGroups.map((group) => {
            // 1. Создаем пустой объект с тем же прототипом (сохраняет класс ShoppingItemsGroupModel)
            const clonedGroup = Object.create(Object.getPrototypeOf(group));

            // 2. Копируем все свойства и создаем НОВЫЙ массив items
            return Object.assign(clonedGroup, group, {
                items: [...group.items],
            });
        });

        if (this.selectedCategory) {
            this.filteredProductGroups = this.filteredProductGroups
                .filter((gm: ShoppingItemsGroupModel) => gm.category.id === this.selectedCategory.id);
        }

        if (this.searchQuery) {
            const lowerQuery: string = this.searchQuery.toLowerCase();

            this.filteredProductGroups = this.filteredProductGroups.filter((model: ShoppingItemsGroupModel) => {
                return model.items.findIndex((item: AbstractShoppingItem) => item.name.toLowerCase().includes(lowerQuery)) >= 0;
            });

            this.filteredProductGroups.forEach((model: ShoppingItemsGroupModel) => {
                model.items = model.items.filter((item: AbstractShoppingItem) => item.name.toLowerCase().includes(lowerQuery));
            });
        }

        this.cdRef.markForCheck();
    }


    private showToast(text: string): void {
        if (this.toastTimer !== null) {
            clearTimeout(this.toastTimer);
        }

        this.toastText = text;
        this.toastVisible = true;
        this.cdRef.markForCheck();
        this.toastTimer = setTimeout(() => {
            this.toastVisible = false;
            this.cdRef.markForCheck();
        }, TOAST_VISIBLE_MS);
    }


    private launchConfetti(): void {
        if (this.confettiTimer !== null) {
            clearTimeout(this.confettiTimer);
        }

        const pieces: Array<ConfettiPiece> = [];
        for (let i = 0; i < CONFETTI_COUNT; i++) {
            pieces.push({
                left: Math.random() * 100,
                color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
                delay: Math.random() * 0.5,
                duration: 1.5 + Math.random(),
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            });
        }

        this.confettiPieces = pieces;
        this.cdRef.markForCheck();
        this.confettiTimer = setTimeout(() => {
            this.confettiPieces = [];
            this.cdRef.markForCheck();
        }, CONFETTI_LIFETIME_MS);
    }


    ngOnDestroy(): void {
        if (this.toastTimer !== null) {
            clearTimeout(this.toastTimer);
        }
        if (this.confettiTimer !== null) {
            clearTimeout(this.confettiTimer);
        }
        if (this.finishTimer !== null) {
            clearTimeout(this.finishTimer);
        }
    }
}
