import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Furniture } from 'src/furniture/entities/furniture.entity';
import { Review } from './entities/review.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,

    @InjectRepository(Furniture)
    private readonly furnitureRepo: Repository<Furniture>,
  ) {}

  async create(userId: number, dto: CreateReviewDto) {
    try {
      const furniture = await this.furnitureRepo.findOne({
        where: { id: dto.furnitureId, isDeleted: false, isActive: true },
      });

      if (!furniture) {
        throw new NotFoundException('Furniture not found');
      }

      const existingReview = await this.reviewRepo.findOne({
        where: {
          user: { id: userId },
          furniture: { id: dto.furnitureId },
        },
      });

      if (existingReview) {
        throw new ConflictException('You have already reviewed this furniture');
      }

      const review = this.reviewRepo.create({
        user: { id: userId },
        furniture,
        rating: dto.rating,
        description: dto.description ?? '',
      });

      return this.reviewRepo.save(review);
    } catch (error) {
      return error;
    }
  }

  async getFurnitureReviews(furnitureId: number) {
    try {
      return this.reviewRepo.find({
        where: { furniture: { id: furnitureId } },
        relations: ['user'],
        order: { createdAt: 'DESC' },
      });
    } catch (error) {
      return error;
    }
  }

  async update(reviewId: number, userId: number, dto: UpdateReviewDto) {
    try {
      const review = await this.reviewRepo.findOne({
        where: { id: reviewId },
        relations: ['user'],
      });

      if (!review) {
        throw new NotFoundException('Review not found');
      }

      if (review.user.id !== userId) {
        throw new ForbiddenException('You can only update your own review');
      }

      Object.assign(review, dto);

      return this.reviewRepo.save(review);
    } catch (error) {
      return error;
    }
  }

  async remove(reviewId: number, userId: number) {
    try {
      const review = await this.reviewRepo.findOne({
        where: { id: reviewId },
        relations: ['user'],
      });

      if (!review) {
        throw new NotFoundException('Review not found');
      }

      if (review.user.id !== userId) {
        throw new ForbiddenException('You can only delete your own review');
      }

      await this.reviewRepo.remove(review);
      return { deleted: true };
    } catch (error) {
      return error;
    }
  }
}
