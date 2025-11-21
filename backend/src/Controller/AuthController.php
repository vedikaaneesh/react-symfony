<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;

class AuthController extends AbstractController
{
    #[Route('/api/register', name: 'api_register', methods: ['POST'])]
    public function register(
        Request $request,
        EntityManagerInterface $em,
        UserPasswordHasherInterface $passwordHasher
    ): JsonResponse {

        $data = json_decode($request->getContent(), true);

        $name = $data['name'] ?? null;
        $email = $data['email'] ?? null;
        $password = $data['password'] ?? null;
        $confirmPassword = $data['confirmPassword'] ?? null;

        // BASIC VALIDATION
        if (!$name || !$email || !$password || !$confirmPassword) {
            return new JsonResponse(['error' => 'All fields are required'], 400);
        }

        if ($password !== $confirmPassword) {
            return new JsonResponse(['error' => 'Passwords do not match'], 400);
        }

        // Email already exists?
        $existing = $em->getRepository(User::class)->findOneBy(['email' => $email]);
        if ($existing) {
            return new JsonResponse(['error' => 'Email already exists'], 409);
        }

        try {
            $user = new User();
            $user->setName($name);
            $user->setEmail($email);
            $user->setPassword(
                $passwordHasher->hashPassword($user, $password)
            );

            $em->persist($user);
            $em->flush();

            return new JsonResponse(['message' => 'User registered'], 201);

        } catch (\Throwable $e) {
            return new JsonResponse(['error' => 'Registration failed'], 500);
        }
    }
}
